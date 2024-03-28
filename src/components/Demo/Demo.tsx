"use client"
import {useWeb3ModalProvider} from "@web3modal/ethers/react";

import {useCallback, useRef, useState} from "react";
import {Model} from "@/components/Demo/types";
import {ModelSelection} from "@/components/Demo/ModelSelection";
import {FONT, FONT_BOLD} from "@/fonts/fonts";
import {AiOutlineLoading3Quarters} from "react-icons/ai";
import ContentEditable from "react-contenteditable";


const HTML_REGULAR =
  /<(?!img|table|\/table|thead|\/thead|tbody|\/tbody|tr|\/tr|td|\/td|th|\/th|br|\/br).*?>/gi

export const Demo = () => {
  const {walletProvider} = useWeb3ModalProvider()

  const [model, setModel] = useState<Model>("dalle")

  const textAreaRef = useRef<HTMLElement>(null)
  const [message, setMessage] = useState<string>("Big ripped rat standing.")
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const onModelChanged = (newModel: Model): void => {
    setModel(newModel)
    console.log(newModel)
  }

  const onGenerate = useCallback(
    async (e: any) => {

    },
    [walletProvider, isLoading]
  )

  const handleKeypress = useCallback(
    (e: any) => {
      if (e.keyCode == 13 && !e.shiftKey) {
        onGenerate(e)
        e.preventDefault()
      }
    },
    [onGenerate]
  )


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
          />
          <div className="rt-TextAreaChrome"></div>
        </div>
        <button
          className={"flex flex-row items-center text-4xl gap-2 px-5 py-2 text-white duration-150 bg-[#0657E0] hover:bg-black " + FONT_BOLD.className}
          onClick={onGenerate}
        >

          {isLoading && <AiOutlineLoading3Quarters className="animate-spin size-4"/>}
          Generate
        </button>
      </div>
    </div>
  )
}