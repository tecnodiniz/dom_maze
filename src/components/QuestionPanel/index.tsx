import type { Opt, Question } from "@/data/types";
import { Card } from "../card";

interface QuestionPanelProps {
  index: number;
  layer: Question[];
  changeKey: (layer: number, index: number) => void;
}

const ButtonOptions = ({
  options,
  setKeyLayer,
}: {
  options?: Opt[];
  setKeyLayer: (key: number, layer: number) => void;
}) => {
  return (
    <>
      {options &&
        options.map((btn, i) => (
          <button key={i} onClick={() => setKeyLayer(btn.key, btn.layer_key)}>
            {btn.answer}
          </button>
        ))}
    </>
  );
};

export const QuestionPanel = ({
  layer,
  index,
  changeKey,
}: QuestionPanelProps) => {
  return (
    <>
      <Card text={layer[index]?.q ?? ""} />
      <ButtonOptions options={layer[index]?.opts} setKeyLayer={changeKey} />
    </>
  );
};
