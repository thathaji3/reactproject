import React from 'react'
import Header from './compenents/header/header'
import { BrowserRouter, Routes, Route, Router } from 'react-router-dom'   // 👈 Added Route here
import Homepage from './pages/Home/homepage'
import Aboutpage from './pages/aboutpage/aboutpage'
import Contactpage from './pages/contact/contactpage'
import Servicespage from "./pages/sevices/servicespage"
import Footer from './compenents/footer/Footer'
function App() {
  return (
    <div> 
      <BrowserRouter>
      <Header/>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/about" element={<Aboutpage />} />
          <Route path="/contact" element={<Contactpage />} />
          <Route path="/services" element={<Servicespage />} />
        </Routes>
      </BrowserRouter>
      <Footer/>
    </div>
  )
}
export default App
