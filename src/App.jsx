import { useState } from "react";
import "./App.css";

function App() {
  const DEFAULT_PIN = "1234567890";

  const [systemPin, setSystemPin] = useState(DEFAULT_PIN);
  const [input, setInput] = useState("");
  const [displayMessage, setDisplayMessage] = useState("INPUT CODE");
  const [mode, setMode] = useState("normal");

  const handleNumber = (num) => {
    setInput((prev) => prev + num);
  };

  const handleEnter = () => {
    if (mode === "normal") {
      if (input === systemPin) {
        setDisplayMessage("OPEN");
      } else {
        setDisplayMessage("LOCKED");
      }
      setInput("");
    } else if (mode === "verifyOld") {
      if (input === systemPin) {
        setDisplayMessage("ENTER NEW CODE");
        setMode("enterNew");
      } else {
        setDisplayMessage("INVALID CODE");
      }
      setInput("");
    } else if (mode === "enterNew") {
      if (input.length >= 8) {
        setSystemPin(input);
        setDisplayMessage("CHANGE CODE SUCCESSFUL");
        setMode("normal");
        setInput("");
      } else {
        setDisplayMessage("CODE SHOULD BE 8 DIGITS");
        setInput("");
      }
    }
  };

  const handleReset = () => {
    setMode("normal");
    setDisplayMessage("INPUT CODE");
    setInput("");
  };

  const handlePin = () => {
    setMode("verifyOld");
    setDisplayMessage("ENTER CURRENT CODE");
    setInput("");
  };

  const handleName = () => {
    setDisplayMessage("LIANDREI LUMBA");
    setInput("");
  };

  const handleSubj = () => {
    setDisplayMessage("C-PEITEL3");
    setInput("");
  };

  return (
    <div className="container">
      <div className="display">
        {input !== "" ? input : displayMessage}
      </div>

      <div className="keypad">
        <button onClick={() => handleNumber(7)}>7</button>
        <button onClick={() => handleNumber(8)}>8</button>
        <button onClick={() => handleNumber(9)}>9</button>

        <button onClick={() => handleNumber(4)}>4</button>
        <button onClick={() => handleNumber(5)}>5</button>
        <button onClick={() => handleNumber(6)}>6</button>

        <button onClick={() => handleNumber(1)}>1</button>
        <button onClick={() => handleNumber(2)}>2</button>
        <button onClick={() => handleNumber(3)}>3</button>

        <button onClick={handleReset}>RESET</button>
        <button onClick={() => handleNumber(0)}>0</button>
        <button onClick={handleEnter}>ENTER</button>

        <button onClick={handleName}>NAME</button>
        <button onClick={handleSubj}>SUBJ</button>
        <button onClick={handlePin}>PIN</button>
      </div>
    </div>
  );
}

export default App;