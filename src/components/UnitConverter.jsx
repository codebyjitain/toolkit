import React, { useState } from "react";
import { Repeat, ArrowLeftRight } from "lucide-react";

// Responsive Unit Converter (Length + Weight + Temperature)
// React + Tailwind + Lucide Icons

export default function UnitConverter() {
  const categories = {
    length: {
      label: "Length",
      units: {
        m: 1,
        km: 1000,
        cm: 0.01,
        mm: 0.001,
        inch: 0.0254,
        ft: 0.3048,
      },
    },
    weight: {
      label: "Weight",
      units: {
        kg: 1,
        g: 0.001,
        mg: 0.000001,
        lb: 0.453592,
        oz: 0.0283495,
      },
    },
    temperature: {
      label: "Temperature",
      units: {
        C: "C",
        F: "F",
        K: "K",
      },
    },
  };

  const [category, setCategory] = useState("length");
  const [from, setFrom] = useState("m");
  const [to, setTo] = useState("km");
  const [value, setValue] = useState("");
  const [result, setResult] = useState("");

  const convertTemperature = (val, fromU, toU) => {
    if (fromU === toU) return val;
    let c;
    if (fromU === "C") c = val;
    else if (fromU === "F") c = (val - 32) * (5 / 9);
    else if (fromU === "K") c = val - 273.15;
    if (toU === "C") return c;
    if (toU === "F") return c * 1.8 + 32;
    if (toU === "K") return c + 273.15;
  };

  const convert = () => {
    if (value.trim() === "") return;
    const num = parseFloat(value);
    if (isNaN(num)) return setResult("Invalid");

    if (category === "temperature") {
      return setResult(convertTemperature(num, from, to).toFixed(4));
    }

    const base = num * categories[category].units[from];
    const out = base / categories[category].units[to];
    setResult(out.toFixed(4));
  };

  const swap = () => {
    const a = from;
    setFrom(to);
    setTo(a);
    if (result) {
      setValue(result);
      setResult("");
    }
  };

  const unitOptions = Object.keys(categories[category].units);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white shadow-md rounded-2xl p-6">
        <h1 className="text-xl font-semibold mb-4">Unit Converter</h1>

        {/* Category */}
        <label className="text-sm font-medium">Category</label>
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            const first = Object.keys(categories[e.target.value].units)[0];
            const second = Object.keys(categories[e.target.value].units)[1];
            setFrom(first);
            setTo(second);
            setValue("");
            setResult("");
          }}
          className="w-full border p-2 rounded-lg mb-4"
        >
          {Object.keys(categories).map((c) => (
            <option key={c} value={c}>{categories[c].label}</option>
          ))}
        </select>

        {/* Input */}
        <label className="text-sm font-medium">Value</label>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter number"
          className="w-full border p-2 rounded-lg mb-4"
        />

        {/* Unit Selectors */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <select value={from} onChange={(e) => setFrom(e.target.value)} className="border p-2 rounded-lg">
            {unitOptions.map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>

          <button
            onClick={swap}
            className="flex items-center justify-center border rounded-lg hover:bg-slate-100"
          >
            <ArrowLeftRight className="w-5 h-5" />
          </button>

          <select value={to} onChange={(e) => setTo(e.target.value)} className="border p-2 rounded-lg">
            {unitOptions.map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </div>

        <button
          onClick={convert}
          className="w-full bg-slate-900 text-white p-3 rounded-lg flex items-center justify-center gap-2"
        >
          <Repeat className="w-5 h-5" /> Convert
        </button>

        {/* Output */}
        <div className="mt-4 p-3 bg-slate-100 rounded-lg text-lg font-medium text-right min-h-[50px]">
          {result || ""}
        </div>
      </div>
    </div>
  );
}