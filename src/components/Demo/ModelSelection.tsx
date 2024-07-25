import {Model} from "@/components/Demo/types";

interface Props {
  activeModel: Model
  onModelSelected: (newModel: Model) => void
}

export const ModelSelection = ({activeModel, onModelSelected}: Props) => {

  const onNewModelSelected = (model: Model) => {
    if (model !== activeModel) {
      onModelSelected(model)
    }
  }

  const boxStyle = {border: "1px solid #2B2B2B"}
  const activeStyle = {
    background: "#03FF67",
    boxShadow: "5px 5px 0 0 black, " +
      "0 0 0 5px transparent"
  }

  return (
    <>
      <div className="flex flex-row flex-wrap items-center gap-10 text-black">
        <div
          onClick={() => onNewModelSelected("dalle")}
          className="flex items-center justify-center min-w-[190px] min-h-[150px] cursor-pointer duration-150 your-element"
          style={activeModel === "dalle" ? {...boxStyle, ...activeStyle} : boxStyle}
        >
          <img
            src="/models/dalle.svg"
            alt="Dall-e"
          />
        </div>
        {/*<div className={"text-3xl hidden lg:block " + FONT_BOLD.className}>X</div>*/}
        <div
          onClick={() => onNewModelSelected("gpt-4o")}
          className="flex items-center justify-center min-w-[190px] min-h-[150px] cursor-pointer duration-150"
          style={activeModel === "gpt-4o" ? {...boxStyle, ...activeStyle} : boxStyle}
        >
          <img
            src="/models/gpt4o.svg"
            alt="gpt-4"
            className="max-w-[170px]"
          />
        </div>
        {/*<div className={"text-3xl hidden lg:block " + FONT_BOLD.className}>X</div>*/}
        <div
          onClick={() => onNewModelSelected("llama3-8b")}
          className="flex items-center justify-center min-w-[190px] min-h-[150px] cursor-pointer duration-150"
          style={activeModel === "llama3-8b" ? {...boxStyle, ...activeStyle} : boxStyle}
        >
          <img
            src="/models/llama3-1-8b.svg"
            alt="Llama"
            className="max-w-[150px]"
          />
        </div>
        {/*<div className={"text-3xl hidden lg:block " + FONT_BOLD.className}>X</div>*/}
        <div
          onClick={() => onNewModelSelected("llama3-70b")}
          className="flex items-center justify-center min-w-[190px] min-h-[150px] cursor-pointer duration-150"
          style={activeModel === "llama3-70b" ? {...boxStyle, ...activeStyle} : boxStyle}
        >
          <img
            src="/models/llama3-1-70b.svg"
            alt="Llama"
            className="max-w-[150px]"
          />
        </div>
        <div
          onClick={() => onNewModelSelected("claude-3-5")}
          className="flex items-center justify-center min-w-[190px] min-h-[150px] cursor-pointer duration-150"
          style={activeModel === "claude-3-5" ? {...boxStyle, ...activeStyle} : boxStyle}
        >
          <img
            src="/models/claude35.svg"
            alt="Llama"
            className="max-w-[138px]"
          />
        </div>
      </div>
    </>
  )
}