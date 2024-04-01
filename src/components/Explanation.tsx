import {FONT} from "@/fonts/fonts";

export const Explanation = () => {
  return (
    <div className="w-full flex flex-col text-xl gap-10 pt-2 pb-32">
      <div className="flex flex-col">
        <div className={"text-4xl " + FONT.className}>
          How it works?
        </div>
        <div className="w-full">
          <img
            src="/explanation.svg"
            alt="explanation"
            className="w-full"
          />
        </div>
        <div className="pt-10 pb-20">
          Your dApp initiates the call for AI inference via an oracle contract connected to off-chain oracle back-end.
          The back-end, running inside teeML, makes the call to an AI API to push it back on-chain, via the same oracle
          to your dApp.
        </div>
      </div>
      <div className="w-full flex flex-col gap-5 text-[#2B2B2B]">
        <div className={"text-4xl " + FONT.className}>
          How the verification works?
        </div>
        <div className="w-full bg-[#D9D9D9] p-4 md:p-8">
          <img
            src="/verify.svg"
            alt="Verify"
            className="w-full"
          />
        </div>
        <div className="w-full pt-10 text-center flex flex-col gap-2">
          <div>
            Galadriel’s teeML is open-sourced.
          </div>
          <div>
            To learn more & verify it yourself <a
            href="https://github.com/galadriel-ai/teeML"
            target="_blank"
            className="underline"
          >
            visit our Github
          </a>
            .
          </div>
        </div>
      </div>
    </div>
  )
}