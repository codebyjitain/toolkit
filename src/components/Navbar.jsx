import React from "react";
import { StickyNote, Calculator, Ruler, DollarSign, Menu } from "lucide-react";
import { Link } from "react-router-dom"; // assuming react-router is used

// Responsive Navbar with all tools navigation

export default function Navbar() {
  const [open, setOpen] = React.useState(false);

  const navItem = "flex items-center gap-2 p-2 hover:bg-slate-100 rounded-lg";

  return (
    <nav className="w-full bg-white shadow-md p-4 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <h1 className="text-xl font-semibold">ToolKit</h1>

        <button
          className="md:hidden border p-2 rounded-lg"
          onClick={() => setOpen(!open)}
        >
          <Menu className="w-6 h-6" />
        </button>

        <div className="hidden md:flex gap-6">
          <Link to="/" className={navItem}><StickyNote className="w-5 h-5" /> Notes</Link>
          <Link to="/calculator" className={navItem}><Calculator className="w-5 h-5" /> Calculator</Link>
          <Link to="/unit-converter" className={navItem}><Ruler className="w-5 h-5" /> Unit Converter</Link>
          <Link to="/currency-converter" className={navItem}><DollarSign className="w-5 h-5" /> Currency Converter</Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden mt-3 flex flex-col gap-2 border-t pt-3">
          <Link to="/notes" className={navItem} onClick={() => setOpen(false)}>
            <StickyNote className="w-5 h-5" /> Notes
          </Link>
          <Link to="/calculator" className={navItem} onClick={() => setOpen(false)}>
            <Calculator className="w-5 h-5" /> Calculator
          </Link>
          <Link to="/unit-converter" className={navItem} onClick={() => setOpen(false)}>
            <Ruler className="w-5 h-5" /> Unit Converter
          </Link>
          <Link to="/currency-converter" className={navItem} onClick={() => setOpen(false)}>
            <DollarSign className="w-5 h-5" /> Currency Converter
          </Link>
        </div>
      )}
    </nav>
  );
}