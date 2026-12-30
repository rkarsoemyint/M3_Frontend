import React from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Header from './components/Header'
import ProductCreate from './pages/ProductCreate'
const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/product-create' element={<ProductCreate />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
