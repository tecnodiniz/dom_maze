import { useEffect, useState } from "react";

import "./App.css";
import { useQuestions } from "./hooks/useQuestions";
import { getLayer } from "./utils";
import { QuestionPanel } from "./components/QuestionPanel";

import logo from "@/assets/img/logo3.jpg";

function Title() {
  return (
    <div className="title">
      <div className="logo">
        <img src={logo} alt="Divina Ordem Mística" />
      </div>
      <div>
        <h2>DIVINA ORDEM MíSTICA</h2>
        <p>A grande sabedoria é entender o planejado no etéreo</p>
      </div>
    </div>
  );
}

function App() {
  const { data } = useQuestions();

  const [currLayer, setCurrLayer] = useState(0);
  const [layer, setLayer] = useState(data["layer_s_1"]);
  const [key, setKey] = useState(0);

  const handleChangeKey = (k: number, l: number) => {
    setCurrLayer(l);
    setKey(k);
  };

  useEffect(() => {
    setLayer(data[getLayer(currLayer)]);
  }, [currLayer]);

  useEffect(() => {
    console.log(layer);
  }, [layer]);
  return (
    <>
      <div className="App">
        <Title />
        <QuestionPanel
          layer={layer ?? []}
          index={key}
          changeKey={handleChangeKey}
        />
      </div>
    </>
  );
}

export default App;
