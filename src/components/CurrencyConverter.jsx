import React, { useEffect, useState } from "react";
import { ArrowLeftRight, RefreshCw } from "lucide-react";

// Currency Converter (Static Rates + LocalStorage Caching)
// React + Tailwind + Lucide Icons

export default function CurrencyConverter() {
  const currencies = ["USD", "INR", "EUR", "GBP", "JPY", "AUD", "CAD", "CNY"];

  const [rates, setRates] = useState({});
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("currency_rates");
    if (stored) {
      setRates(JSON.parse(stored));
    } else {
      const defaultRates = {
        USD: 1,
        INR: 83.2,
        EUR: 0.92,
        GBP: 0.79,
        JPY: 150.1,
        AUD: 1.52,
        CAD: 1.37,
        CNY: 7.1,
      };
      setRates(defaultRates);
      localStorage.setItem("currency_rates", JSON.stringify(defaultRates));
    }
  }, []);

  const convert = () => {
    if (!amount.trim() || isNaN(amount)) return setResult("Invalid");
    const base = parseFloat(amount) / rates[from];
    const output = base * rates[to];
    setResult(output.toFixed(4));
  };

  const swap = () => {
    const a = from;
    setFrom(to);
    setTo(a);
    if (result) {
      setAmount(result);
      setResult("");
    }
  };

  const refreshRates = () => {
    // Normally API call — here simulated static update
    const updated = {
      USD: 1,
      INR: 83.2,
      EUR: 0.92,
      GBP: 0.79,
      JPY: 150.1,
      AUD: 1.52,
      CAD: 1.37,
      CNY: 7.1,
    };
    setRates(updated);
    localStorage.setItem("currency_rates", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white shadow-md rounded-2xl p-6">
        <h1 className="text-xl font-semibold mb-4">Currency Converter</h1>

        <button
          onClick={refreshRates}
          className="mb-4 flex items-center gap-2 border p-2 rounded-lg hover:bg-slate-100"
        >
          <RefreshCw className="w-4 h-4" /> Refresh Rates
        </button>

        <label className="text-sm font-medium">Amount</label>
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
          className="w-full border p-2 rounded-lg mb-4"
        />

        {/* Selectors */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <select value={from} onChange={(e) => setFrom(e.target.value)} className="border p-2 rounded-lg">
            {currencies.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <button
            onClick={swap}
            className="flex items-center justify-center border rounded-lg hover:bg-slate-100"
          >
            <ArrowLeftRight className="w-5 h-5" />
          </button>

          <select value={to} onChange={(e) => setTo(e.target.value)} className="border p-2 rounded-lg">
            {currencies.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <button
          onClick={convert}
          className="w-full bg-slate-900 text-white p-3 rounded-lg flex items-center justify-center gap-2"
        >
          Convert
        </button>

        <div className="mt-4 p-3 bg-slate-100 rounded-lg text-lg font-medium text-right min-h-[50px]">
          {result}
        </div>
      </div>
    </div>
  );
}