"use client";
import { useState } from "react";
import ButtonContainer from "./components/ButtonContainer";
import Display from "./components/Display";

function App() {
  const [calVal, setCalVal] = useState<string>("");

  const onButtonClick = (buttonText: string) => {
    if (buttonText === "c") {
      setCalVal("");
    } else if (buttonText === "=") {
      try {
        const result = eval(calVal);
        setCalVal(String(result));
      } catch {
        setCalVal("Error");
      }
    } else {
      const newDisplayValue = calVal + buttonText;
      setCalVal(newDisplayValue);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-72 backdrop-blur-lg bg-white/10 border border-white/20 p-4 rounded-2xl shadow-2xl">
        <Display displayValue={calVal} />
        <ButtonContainer onButtonClick={onButtonClick} />
      </div>
    </div>
  );
}

export default App;