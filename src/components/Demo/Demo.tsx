"use client"
import {useWeb3Modal, useWeb3ModalAccount, useWeb3ModalProvider} from "@web3modal/ethers/react";
import {BrowserProvider, Contract, ethers, TransactionReceipt} from "ethers";

import {useCallback, useEffect, useRef, useState} from "react";
import {ChatMessage, Model} from "@/components/Demo/types";
import {ModelSelection} from "@/components/Demo/ModelSelection";
import {FONT, FONT_BOLD} from "@/fonts/fonts";
import {AiOutlineLoading3Quarters} from "react-icons/ai";
import ContentEditable from "react-contenteditable";
import {ABI_DALLE} from "@/types/abis/dalle";
import {ABI_GPT4} from "@/types/abis/gpt4";
import {ABI_MISTRAL} from "@/types/abis/mistral";


const HTML_REGULAR =
  /<(?!img|table|\/table|thead|\/thead|tbody|\/tbody|tr|\/tr|td|\/td|th|\/th|br|\/br).*?>/gi


interface OracleResult {
  text?: string
  imageUrl?: string
}

export const Demo = () => {
  const {open} = useWeb3Modal()
  const {isConnected} = useWeb3ModalAccount()
  const {walletProvider} = useWeb3ModalProvider()

  const [model, setModel] = useState<Model>("dalle")

  const textAreaRef = useRef<HTMLElement>(null)

  const [isUnconnectedRequestMade, setIsUnconnectedRequestMade] = useState<boolean>(false)

  const [message, setMessage] = useState<string>("Big ripped rat standing.")
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isResultLoading, setIsResultLoading] = useState<boolean>(false)

  const [oracleResult, setOracleResult] = useState<OracleResult | undefined>()
  const [lastTxHash, setLastTxHash] = useState<string>("")

  useEffect(() => {
    if (isConnected && isUnconnectedRequestMade) {
      const input = (textAreaRef.current?.innerHTML?.replace(HTML_REGULAR, '') || '')
        .replace(/(<br\s*\/?>\s*)+$/, '')
      if (input && walletProvider) {
        setIsUnconnectedRequestMade(false)
        onGenerateConnected(input)
      }
    }
  }, [isConnected])

  const onModelChanged = (newModel: Model): void => {
    setModel(newModel)
    console.log(newModel)
  }

  const onGenerate = async (e: any) => {
    if (isLoading) return
    const input = (textAreaRef.current?.innerHTML?.replace(HTML_REGULAR, '') || '')
      .replace(/(<br\s*\/?>\s*)+$/, '')

    setIsLoading(true)
    if (!input) return
    if (!isConnected || !walletProvider) {
      setIsUnconnectedRequestMade(true)
      await open()
    } else {
      await onGenerateConnected(input)
    }
    setIsLoading(false)
  }

  const onGenerateConnected = async (input: string) => {
    if (!walletProvider) return
    setIsResultLoading(true)
    setOracleResult(undefined)
    setLastTxHash("")
    try {
      const ethersProvider = new BrowserProvider(walletProvider)
      const signer = await ethersProvider.getSigner()
      let contract
      if (model === "dalle") {
        contract = new Contract(process.env.NEXT_PUBLIC_DALLE_CONTRACT_ADDRESS || "", ABI_DALLE, signer)
        await handleDalleRequest(contract, input)
      } else if (model === "gpt-4") {
        contract = new Contract(process.env.NEXT_PUBLIC_GPT4_CONTRACT_ADDRESS || "", ABI_GPT4, signer)
        await handleChatRequest(contract, input)
      } else if (model === "mixtral") {
        contract = new Contract(process.env.NEXT_PUBLIC_MIXTRAL_CONTRACT_ADDRESS || "", ABI_MISTRAL, signer)
        await handleChatRequest(contract, input)
      }
    } catch (e) {
      console.log(e)
    }

    setIsResultLoading(false)
  }

  const handleKeypress = useCallback(
    (e: any) => {
      if (e.keyCode == 13 && !e.shiftKey) {
        onGenerate(e)
        e.preventDefault()
      }
    },
    [onGenerate]
  )

  const handleDalleRequest = async (contract: Contract, input: string) => {
    const tx = await contract.initializeMint(input)
    const receipt = await tx.wait()
    if (!receipt || !receipt.status) return
    setLastTxHash(receipt.hash)
    const tokenId = getNftId(receipt, contract)
    if (tokenId !== undefined) {
      const tokenUri = await pollTokenUri(contract, tokenId)
      if (tokenUri) {
        setOracleResult({
          imageUrl: tokenUri
        })
      }
    }
  }

  const getNftId = (receipt: TransactionReceipt, contract: Contract): number | undefined => {
    let nftId
    for (const log of receipt.logs) {
      try {
        const parsedLog = contract.interface.parseLog(log)
        if (parsedLog && parsedLog.name === "MintInputCreated") {
          // Second event argument
          nftId = ethers.toNumber(parsedLog.args[1])
        }
      } catch (error) {
        // This log might not have been from your contract, or it might be an anonymous log
        console.log("Could not parse log:", log)
      }
    }
    return nftId;
  }

  const pollTokenUri = async (contract: Contract, tokenId: number): Promise<string | undefined> => {
    // max amount of time to wait
    for (let i = 0; i < 120; i++) {
      try {
        const uri = await contract.tokenURI(tokenId)
        if (uri) return uri
      } catch (e) {
      }
      await new Promise(resolve => setTimeout(resolve, 1000))
    }
  }
  const handleChatRequest = async (contract: Contract, input: string) => {
    const tx = await contract.startChat(input)
    const receipt = await tx.wait()
    if (!receipt || !receipt.status) return
    setLastTxHash(receipt.hash)
    const chatId = getChatId(receipt, contract)
    if (chatId === undefined) return
    while (true) {
      const newMessages: ChatMessage[] = await getContractMessages(contract, chatId);
      if (newMessages && newMessages.length >= 2) {
        const lastMessage = newMessages.at(-1)
        if (lastMessage) {
          if (lastMessage.role == "assistant") {
            setOracleResult({
              text: lastMessage.content
            })
            break
          }
        }
      }
      await new Promise(resolve => setTimeout(resolve, 2000))
    }
  }

  function getChatId(receipt: TransactionReceipt, contract: Contract) {
    let chatId
    for (const log of receipt.logs) {
      try {
        const parsedLog = contract.interface.parseLog(log)
        if (parsedLog && parsedLog.name === "ChatCreated") {
          // Second event argument
          chatId = ethers.toNumber(parsedLog.args[1])
        }
      } catch (error) {
        // This log might not have been from your contract, or it might be an anonymous log
        console.log("Could not parse log:", log)
      }
    }
    return chatId;
  }

  async function getContractMessages(
    contract: Contract,
    chatId: number,
  ): Promise<ChatMessage[]> {
    const messages = await contract.getMessageHistoryContents(chatId)
    const roles = await contract.getMessageHistoryRoles(chatId)

    const newMessages: ChatMessage[] = []
    messages.forEach((message: any, i: number) => {
      newMessages.push({
        role: roles[i],
        content: messages[i]
      })
    })
    return newMessages;
  }


  return (
    <div className="flex flex-col w-full items-start gap-10 pt-16">
      <div className={"text-4xl " + FONT.className}>
        Select model
      </div>
      <ModelSelection
        activeModel={model}
        onModelSelected={onModelChanged}
      />

      <div className={"pt-20 text-4xl " + FONT.className}>
        Prompt
      </div>
      <div className="flex flex-row w-full text-black">
        <div
          className="rt-TextAreaRoot rt-r-size-1 rt-variant-surface flex-1 chat-textarea bg-white"
          style={{border: "1px solid #2B2B2B"}}
        >
          <ContentEditable
            innerRef={textAreaRef}
            style={{
              minHeight: "50px",
              maxHeight: "200px",
              overflowY: "auto",
              fontSize: "18px",
              paddingTop: "13px",
              paddingBottom: "13px",
            }}
            className="rt-TextAreaInput text-base focus:outline-none flex px-2"
            html={message}
            disabled={isLoading}
            onChange={(e) => {
              setMessage(e.target.value.replace(HTML_REGULAR, ''))
            }}
            onKeyDown={(e) => {
              handleKeypress(e)
            }}
            onClick={(e) => {
              if (message === "Big ripped rat standing.") {
                setMessage("")
              }
            }}
          />
          <div className="rt-TextAreaChrome"></div>
        </div>
        <button
          className={"flex flex-row items-center text-xl md:text-4xl gap-2 px-5 py-2 text-white duration-150 bg-[#0657E0] hover:bg-black " + FONT_BOLD.className}
          onClick={onGenerate}
        >

          {isLoading && <AiOutlineLoading3Quarters className="animate-spin size-4"/>}
          Generate
        </button>
      </div>

      <div className="w-full flex flex-col md:flex-row gap-8">
        <div className="md:basis-1/2 bg-[#2B2B2B] p-5">
          <div className={"text-4xl text-[#03FF67] " + FONT.className}>
            Result
          </div>
          <div className="pt-6 pl-4 flex flex-col gap-4 text-white">
            {(!oracleResult && !isResultLoading) &&
              <div>Use the demo to see the results</div>
            }
            {isResultLoading &&
              <AiOutlineLoading3Quarters className="animate-spin size-4 py-4 max-h-36 w-full h-full"/>
            }
            {oracleResult &&
              <div>
                {oracleResult.text &&
                  <div>
                    {oracleResult.text}
                  </div>
                }
                {oracleResult.imageUrl &&
                  <img
                    src={oracleResult.imageUrl}
                    alt={"Result"}
                  />
                }
              </div>
            }

          </div>
        </div>

        <div className="md:basis-1/2 p-5 text-xl border-[1px] border-[#2B2B2B]">
          <div className={"text-4xl " + FONT.className}>
            How it works?
          </div>
          <div className="pt-6 px-4 flex flex-col gap-4 text-black">
            <div className="flex flex-row gap-4">
              <div>1.</div>
              <div>
                dApp contract calls the oracle contract to make a call for an AI model — say, DALL-E.
              </div>
            </div>
            <div className="flex flex-row gap-4">
              <div>2.</div>
              <div>
                The oracle backend running inside TEE (teeML) makes a call to DALL-E API, off-chain.
              </div>
            </div>
            <div className="flex flex-row gap-4">
              <div>3.</div>
              <div>
                In 10-20s DALL-E API returns a result to the oracle backend.
              </div>
            </div>
            <div className="flex flex-row gap-4">
              <div>4.</div>
              <div>
                The oracle contract calls the callback function in your contract, containing the DALL-E response.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-10 md:flex-row w-full justify-between pt-8 text-[#2B2B2B]">
        <div>
          <div>last tx hash:</div>
          <div>
            {lastTxHash &&
              <a
                href={`https://explorer.galadriel.com/transaction/${lastTxHash}`}
                target="_blank"
                className="underline"
              >
                {lastTxHash.slice(0, 12)}...
              </a>
            }
          </div>
        </div>
        <div>
          <div>dApp contract:</div>
          <div>
            {model === "dalle" &&
              <a
                href={`https://explorer.galadriel.com/contract/${process.env.NEXT_PUBLIC_DALLE_CONTRACT_ADDRESS || ""}`}
                target="_blank"
                className="underline"
              >
                {(process.env.NEXT_PUBLIC_DALLE_CONTRACT_ADDRESS || "").slice(0, 12)}...
              </a>
            }
            {model === "gpt-4" &&
              <a
                href={`https://explorer.galadriel.com/contract/${process.env.NEXT_PUBLIC_GPT4_CONTRACT_ADDRESS || ""}`}
                target="_blank"
                className="underline"
              >
                {(process.env.NEXT_PUBLIC_GPT4_CONTRACT_ADDRESS || "").slice(0, 12)}...
              </a>
            }
            {model === "gpt-4" &&
              <a
                href={`https://explorer.galadriel.com/contract/${process.env.NEXT_PUBLIC_MIXTRAL_CONTRACT_ADDRESS || ""}`}
                target="_blank"
                className="underline"
              >
                {(process.env.NEXT_PUBLIC_MIXTRAL_CONTRACT_ADDRESS || "").slice(0, 12)}...
              </a>
            }
          </div>
        </div>
        <div>
          <div>oracle contract:</div>
          <div>
            <a
              href={`https://explorer.galadriel.com/contract/${process.env.NEXT_PUBLIC_ORACLE_CONTRACT_ADDRESS || ""}`}
              target="_blank"
              className="underline"
            >
              {(process.env.NEXT_PUBLIC_ORACLE_CONTRACT_ADDRESS || "").slice(0, 12)}...
            </a>

          </div>
        </div>
      </div>
    </div>
  )
}