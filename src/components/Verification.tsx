"use client"

import {FONT} from "@/fonts/fonts";
import {useEffect, useRef, useState} from "react";
import {AiOutlineLoading3Quarters} from "react-icons/ai";
import {Checkmark, DownArrow, UpArrow} from "@/components/Icons";

interface Transaction {
  hash: string
  timestamp: string
}

export const Verification = () => {

  let [isLoading, setIsLoading] = useState<boolean>(false)
  let [transactions, setTransactions] = useState<Transaction[]>([])

  let [openedTransaction, setOpenedTransaction] = useState<number | undefined>()

  const effectRan = useRef(false)
  useEffect(() => {
    if (!effectRan.current) {
      effectRan.current = true;
      if (!transactions.length && !isLoading) {
        getTransactions()
      }
    }
  }, [])

  const getTransactions = async () => {
    setIsLoading(true)
    try {
      const res = await fetch(
        "/api/contract",
        {
          body: JSON.stringify({
            address: process.env.NEXT_PUBLIC_ORACLE_ACCOUNT_ADDRESS
          }),
          method: "POST"
        }
      )
      const resJson = await res.json()
      if (resJson && resJson.items) {
        const queriedTransactions: Transaction[] = []
        resJson.items.forEach((i: any) => {
          if (i.to?.is_contract) {
            queriedTransactions.push({
              hash: i.hash,
              timestamp: i.timestamp,
            })
          }
        })
        setTransactions(queriedTransactions)
      }
    } catch (e) {
      console.log(e)
    }
    setIsLoading(false)
  }

  function formatDateString(dateString: string): string {
    const date = new Date(dateString);
    // Options for formatting the date and time
    const dateTimeOptions: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true, // Use 12-hour format
    };

    // Options for formatting the timezone
    const timeZoneOptions: Intl.DateTimeFormatOptions = {
      timeZoneName: 'shortOffset', // Short offset, e.g., "+03:00"
    };

    // Format the date and time
    const formattedDateTime = new Intl.DateTimeFormat('en-US', dateTimeOptions).format(date);

    // Format the timezone
    const formattedTimeZone = new Intl.DateTimeFormat('en-US', timeZoneOptions).format(date).split(' ')[1]; // Extracting the timezone part

    // Construct the final string
    return `${formattedDateTime} ${formattedTimeZone}`.replaceAll(',', ''); // Remove the comma
  }

  function formatDateStringMobile(dateString: string): string {
    const date = new Date(dateString);

    // Padding function to add leading zeros if necessary
    const pad = (num: number) => num.toString().padStart(2, '0');

    const hours = pad(date.getUTCHours());
    const minutes = pad(date.getUTCMinutes());
    const day = pad(date.getUTCDate());

    // Array of month names
    const months = ["January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"];
    const month = months[date.getUTCMonth()]; // getUTCMonth() returns 0 for January, 1 for February, etc.

    return `${hours}:${minutes} ${day} ${month}`;
  }

  const onOpenTransaction = (i: number): void => {
    setOpenedTransaction(i)
  }

  const getSlicedTxHash = (hash: string): string => {
    return `${hash.slice(0, 12)}...${hash.slice(-4)}`
  }

  return (
    <div className="w-full pb-20">
      <div className={"text-4xl pb-10 " + FONT.className}>
        Recent transactions with verified attestations
      </div>
      <div className="w-full md:pr-6 bg-[#2B2B2B] text-[#F8F8F8]">
        <div
          className="p-6 text-xl text-center text-[#9E9E9E]"
        >
          Click to see more info
        </div>
        <div className="w-full min-h-[300px] pl-1 md:pl-6 flex flex-col gap-6 max-h-[200px] overflow-y-auto">
          {isLoading && <div className="w-full pt-20">
            <AiOutlineLoading3Quarters className="animate-spin size-4 h-24 w-24 mx-auto"/>
          </div>}
          {transactions.map((t, i) =>
            <div
              key={`tx-${i}`}
              className={"bg-[#393939] flex flex-col gap-4 " + (openedTransaction === i ? "" : "cursor-pointer")}
              onMouseLeave={() => setOpenedTransaction(undefined)}
            >
              <div
                className="flex flex-col md:flex-row p-4 md:p-6 justify-between w-full cursor-pointer"
                onClick={() => {
                  openedTransaction === i ? setOpenedTransaction(undefined) : setOpenedTransaction(i)
                }}
              >
                <div className="flex flex-row gap-4">
                  <Checkmark/>
                  <div className="hidden md:flex">
                    {getSlicedTxHash(t.hash)}
                  </div>
                  <div className="flex md:hidden">
                    {t.hash.slice(0, 8)}...{t.hash.slice(-4)}
                  </div>
                </div>
                <div className="hidden md:block text-[#7A7A7A]">
                  {formatDateString(t.timestamp)}
                </div>
                <div className="flex flex-row justify-between md:hidden pt-3 text-[#7A7A7A]">
                  <div>
                    {openedTransaction === i ?
                      <UpArrow/>
                      :
                      <DownArrow/>
                    }
                  </div>
                  <div>
                    {formatDateStringMobile(t.timestamp)}
                  </div>
                </div>
              </div>
              {openedTransaction === i &&
                <div className="w-full pb-6 px-6 md:px-20 flex flex-col gap-6">
                  <div className="w-full flex flex-col gap-1">
                    <div>
                      see transaction:
                    </div>
                    <div className="md:pl-10">
                      <a
                        href={`https://explorer.galadriel.com/tx/${t.hash}`}
                        target="_blank"
                        className="text-[#5494FF] underline break-all"
                      >
                        explorer.galadriel.com/tx/{getSlicedTxHash(t.hash)}
                      </a>
                    </div>
                  </div>
                  <div className="w-full flex flex-col gap-1">
                    <div>
                      to verify tx attestation:
                    </div>
                    <div className="md:pl-10">
                      <a
                        href="https://github.com/galadriel-ai/teeML/tree/main/verify"
                        target="_blank"
                        className="text-[#5494FF] underline"
                      >
                        github.com/galadriel-ai/teeML/tree/main/verify
                      </a>
                    </div>
                  </div>
                </div>
              }
            </div>
          )}
        </div>
      </div>
      <div
        className="text-[#2B2B2B] pt-6"
      >
        These transactions have used teeML and received cryptographic attestations which prove the integrity of the
        execution.
      </div>

      <div className={"text-4xl pt-32 pb-10 " + FONT.className}>
        How can I verify attestations?
      </div>
      <div className="text-xl text-[#2B2B2B] pb-10">
        Galadriel’s teeML is <span className="font-bold">fully open-sourced.</span><br/>
        To learn how it works in detail and verify attestations go to <a
        href="https://github.com/galadriel-ai/teeML"
        target="_blank"
        className="underline"
      >
        teeML Github
      </a>
        .
      </div>
    </div>
  )
}
