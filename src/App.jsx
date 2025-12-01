import React from 'react'
import NotesApp from './components/NotesApp'
import Calculator from './components/Calculator'
import UnitConverter from './components/UnitConverter'
import CurrencyConverter from './components/CurrencyConverter'
import Navbar from './components/Navbar'
import { Route, Router, Routes } from 'react-router-dom'

const App = () => {
  return (
    <div>
      {/* <NotesApp /> */}
      {/* <Calculator /> */}
      {/* <UnitConverter /> */}
      {/* <CurrencyConverter /> */}
      <Navbar />

      <Routes>
        <Route path="/" element={<NotesApp />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/unit-converter" element={<UnitConverter />} />
        <Route path="/currency-converter" element={<CurrencyConverter />} />
      </Routes>
    </div>
  )
}

export default App