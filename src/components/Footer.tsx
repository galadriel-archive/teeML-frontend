import {FONT_BOLD} from "@/fonts/fonts";

export const Footer = () => {
  return (
    <div className="flex flex-col justify-center items-center w-full min-h-[400px] bg-[#2B2B2B] text-white">
      <div className={"text-9xl " + FONT_BOLD.className}>
        teeML
      </div>
      <div className="text-4xl">
        <a
          href="https://github.com/galadriel-ai/teeML"
          target="_blank"
          className="underline"
        >
          learn more
        </a>
      </div>
    </div>
  )
}