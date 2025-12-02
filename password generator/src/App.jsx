import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [length, setlength] = useState(8); // usestate hook -- change state 
  const [use_num, setnum] = useState(false);
  const [use_char, setchar] = useState(false);
  const [password, setPassword] = useState("");

  // useref hook -- give reference to the function
  const pass_ref = useRef(null);

  const passwordGenerator = useCallback(() => {
    // usecallback hook -- stops recreation of function
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (use_num) str += "0123456789";
    if (use_char) str += "!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, use_num, use_char, setPassword]); // dependencies

  const CopyPasswordToClipboard = useCallback(() => {
    pass_ref.current?.select();
    // to select a particular range
    // pass_ref.current?.setSelectionRange(0,4);
    window.navigator.clipboard.writeText(password);
  }, [password]);

  // useEffect hook -- rerender automatically if any of the dependencies is changed.
  useEffect(() => {
    passwordGenerator();
  }, [length, use_num, use_char, passwordGenerator]);

  return (
    <>
      <div>
        <h1 className="heading">Password Generator</h1>
        <input
          type="text"
          value={password}
          className="input-box"
          placeholder="password"
          readOnly
          ref={pass_ref}
        />
        <button id="btn" onClick={CopyPasswordToClipboard}>Copy</button>
      </div>
      <div>
        <input
          type="range"
          min={8}
          max={50}
          value={length}
          className="cursor-pointer"
          onChange={(e) => {
            setlength(e.target.value);
          }}
        />
        <label>Length :{length}</label>
      </div>

      <div>
        <input
          type="checkbox"
          defaultChecked={use_num}
          id="numberInput"
          onChange={() => {
            setnum((prev) => !prev);
          }}
        />
        <label htmlFor="numberInput">Numbers</label>
      </div>
      <div>
        <input
          type="checkbox"
          defaultChecked={use_char}
          id="charInput"
          onChange={() => {
            setchar((prev) => !prev);
          }}
        />
        <label htmlFor="charInput">Characters</label>
      </div>
    </>
  );
}

export default App;
