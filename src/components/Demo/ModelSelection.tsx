import {Model} from "@/components/Demo/types";
import {FONT_BOLD} from "@/fonts/fonts";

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

  //
  return (
    <div className="flex flex-col md:flex-row items-center gap-10 text-black">
      <div
        onClick={() => onNewModelSelected("dalle")}
        className="flex items-center justify-center min-w-[200px] min-h-[150px] cursor-pointer duration-150 your-element"
        style={activeModel === "dalle" ? {...boxStyle, ...activeStyle} : boxStyle}
      >
        <img
          src="/models/dalle.svg"
          alt="Dall-e"
        />
      </div>
      <div className={"text-3xl hidden lg:block " + FONT_BOLD.className}>X</div>
      <div
        onClick={() => onNewModelSelected("gpt-4")}
        className="flex items-center justify-center min-w-[200px] min-h-[150px] cursor-pointer duration-150"
        style={activeModel === "gpt-4" ? {...boxStyle, ...activeStyle} : boxStyle}
      >
        <img
          src="/models/gpt4.svg"
          alt="gpt-4"
        />
      </div>
      <div className={"text-3xl hidden lg:block " + FONT_BOLD.className}>X</div>
      <div
        onClick={() => onNewModelSelected("mixtral")}
        className="flex items-center justify-center min-w-[200px] min-h-[150px] cursor-pointer duration-150"
        style={activeModel === "mixtral" ? {...boxStyle, ...activeStyle} : boxStyle}
      >
        <img
          src="/models/groq.svg"
          alt="Mistral"
        />
      </div>
    </div>
  )
}