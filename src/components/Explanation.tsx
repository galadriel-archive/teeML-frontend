import {FONT} from "@/fonts/fonts";

export const Explanation = () => {
  return (
    <div className="w-full flex flex-col text-xl gap-10 pt-10">
      <div className="flex flex-col">
        <div className={"text-4xl md:mb-[-50px] " + FONT.className}>
          How it works?
        </div>
        <div className="w-full">
          <img
            src="/explanation.svg"
            alt="explanation"
            className="w-full"
          />
        </div>
        <div className="pt-10 pb-20 text-[#2B2B2B]">
          Your dApp calls AI inference via an oracle contract. Oracle back-end is off-chain and runs inside the teeML, a
          fully encrypted hardware enclave. The teeML makes the call to an AI API and pushes it back on-chain, via the
          same oracle to your dApp.
        </div>
      </div>
    </div>
  )
}