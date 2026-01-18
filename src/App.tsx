import { useEffect, useState } from "react";
import Card from "./components/card";
import Title from "./components/title";

import "./App.css";
import { useQuestions } from "./hooks/useQuestions";
import { selectLayer } from "./utils";

function App() {
  const { questions } = useQuestions();
  const [currLayer, setCurrLayer] = useState(0);
  const [layer, setLayer] = useState(questions.layer_s_1);
  const [key, setKey] = useState(0);

  const receiveKey = (k: any, l: any) => {
    setCurrLayer(l);
    setKey(k);
  };

  useEffect(() => {
    setLayer(selectLayer(currLayer, questions));
  }, [currLayer]);

  useEffect(() => {
    console.log("camada", currLayer);
    console.log("camada", key);
  }, [key, layer]);

  return (
    <>
      <div className="App">
        <Title />
        <Card layer={layer} index={key} sendKey={receiveKey} />
      </div>
    </>
  );
}

export default App;
