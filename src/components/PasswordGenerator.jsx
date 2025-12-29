import React, { useCallback, useEffect, useState, useRef } from "react";

const PasswordGenerator = () => {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [characterAllowed, setCharacterAllowed] = useState(false);
  const [password, setPassword] = useState("");

  // useRef hook
  const passwortRef = useRef(null);

  const chachedPasswordGenerator = useCallback(() => {
    let pass = "";
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if (characterAllowed) {
      str += "!@#$%^&*()_+-=[]{}|;:'\",.<>?/`~";
    }
    if (numberAllowed) {
      str += "0123456789";
    }

    for (let i = 1; i <= length; i++) {
      let randomIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(randomIndex);
    }
    setPassword(pass);
    // console.log(pass);
  }, [length, numberAllowed, characterAllowed]);

  useEffect(() => {
    chachedPasswordGenerator();
  }, [length, numberAllowed, characterAllowed]);

  const copyPasswordToClipBoard = useCallback(() => {
    // console.log(passwortRef); //AN OBJECT
    // console.log(passwortRef.current.value);
    passwortRef.current?.select();
    // passwortRef.current?.setSelectionRange(0, 3); first three character will be selected
    window.navigator.clipboard.writeText(password);
    // window.navigator.clipboard.writeText(passwortRef.current.value);
  }, [password]);

  return (
    <div>
      <div className="min-h-screen flex items-center justify-center flex-col bg-black">
        {/* Top input + copy */}

        <div className="w-[600px] bg-slate-900 rounded-xl p-4 shadow-lg">
          {/* INPUT + COPY (END TO END) */}
          <div className="flex ">
            <input
              type="text"
              value={password}
              readOnly
              ref={passwortRef}
              className="flex-1 bg-amber-50 text-red-800 px-3 py-2 rounded-md outline-none"
            />
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
              onClick={copyPasswordToClipBoard}
            >
              Copy
            </button>
          </div>
        </div>
        {/* Bottom controls */}
        <div className="flex items-center gap-4 text-sm text-orange-400">
          {/* Slider */}
          <input
            type="range"
            min={6}
            max={50}
            value={length}
            className="accent-blue-500 cursor-pointer"
            onChange={(e) => {
              setLength(parseInt(e.target.value));
            }}
          />
          {/* Length */}
          <span>Length: ({length})</span>

          {/* Checkboxes */}
          <div className="flex items-center gap-1">
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              id="numberInput"
              onChange={() => {
                setNumberAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>

          <div className="flex items-center gap-1">
            <input
              type="checkbox"
              id="characterInput"
              onChange={() => {
                setCharacterAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="characterInput">Characters</label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PasswordGenerator;
