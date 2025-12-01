import React, { useState } from "react";
import { Delete, Divide, Minus, Plus, X } from "lucide-react";

// Simple, responsive calculator using React + Tailwind + Lucide icons

export default function Calculator() {
  const [input, setInput] = useState("");

  const append = (val) => {
    setInput((prev) => prev + val);
  };

  const clearAll = () => setInput("");

  const backspace = () => setInput((prev) => prev.slice(0, -1));

  const calculate = () => {
    try {
      // evaluate safely
      const result = Function(`return (${input})`)();
      setInput(String(result));
    } catch {
      setInput("Error");
    }
  };

  const btn = "flex items-center justify-center p-4 text-xl font-semibold border rounded-lg hover:bg-slate-100";

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white shadow-md rounded-2xl p-4">
        <div className="mb-4 p-4 bg-slate-100 rounded-lg text-right text-2xl font-medium min-h-[60px] break-words">
          {input || "0"}
        </div>

        <div className="grid grid-cols-4 gap-3">
          <button onClick={clearAll} className={`${btn} bg-red-100 text-red-700`}>AC</button>
          <button onClick={backspace} className={btn}><Delete className="w-5 h-5" /></button>
          <button onClick={() => append("/")} className={btn}><Divide className="w-5 h-5" /></button>
          <button onClick={() => append("*")} className={btn}><X className="w-5 h-5" /></button>

          <button onClick={() => append("7")} className={btn}>7</button>
          <button onClick={() => append("8")} className={btn}>8</button>
          <button onClick={() => append("9")} className={btn}>9</button>
          <button onClick={() => append("-")} className={btn}><Minus className="w-5 h-5" /></button>

          <button onClick={() => append("4")} className={btn}>4</button>
          <button onClick={() => append("5")} className={btn}>5</button>
          <button onClick={() => append("6")} className={btn}>6</button>
          <button onClick={() => append("+")} className={btn}><Plus className="w-5 h-5" /></button>

          <button onClick={() => append("1")} className={btn}>1</button>
          <button onClick={() => append("2")} className={btn}>2</button>
          <button onClick={() => append("3")} className={btn}>3</button>
          <button
            onClick={calculate}
            className={`${btn} row-span-2 bg-slate-900 text-white text-2xl flex items-center justify-center`}
          >=
          </button>

          <button onClick={() => append("0")} className={`${btn} col-span-2`}>0</button>
          <button onClick={() => append(".")} className={btn}>.</button>
        </div>
      </div>
    </div>
  );
}