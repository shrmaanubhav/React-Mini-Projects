import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [isResultShown, setIsResultShown] = useState(false);


  const handleClick = (value) => {
    if (value === "X") {
      setInput((prev) => prev.slice(0, -1));
      return;
    }
  
    if (isResultShown) {
      setInput(value);   
      setResult("");          
      setIsResultShown(false);
    } else {
      setInput((prev) => prev + value);
    }
  };
  

  const handleClear = () => {
    setInput("");
    setResult("");
  };

  const handleCalculate = () => {
    try {
      setResult(eval(input).toString());
      setIsResultShown(true);
    } catch {
      setResult("Error");
      setIsResultShown(true);
    }
  };

  const buttons = [
    "C", "(", ")", "/",
    "7", "8", "9", "*",
    "4", "5", "6", "-",
    "1", "2",  "3", "+",
    ".", "0", "X", "=",
  ];

  return (
    <>
      <div className="calculator">
        <div className="display-wrapper">
          <div className="display">
            <div className="input">{input || "0"}</div>
            <div className="result">{result || "0"}</div>
          </div>
        </div>
        <div className="buttons">
          {buttons.map((btn, i) => {
            if (btn === "=") {
              return (
                <button key={i} className="equal" onClick={handleCalculate}>
                  {btn}
                </button>
              );
            }
            if (btn === "C") {
              return (
                <button key={i} className="clear" onClick={handleClear}>
                  {btn}
                </button>
              );
            }
            return (
              <button key={i} onClick={() => handleClick(btn)}>
                {btn}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;