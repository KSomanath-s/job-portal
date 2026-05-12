import React from 'react'
// import Header from './components/Header'
import Register from './components/Register'
import Login from './components/Login'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
const App = () => {
  return (
    <>
      <div className='bg-red-500 max-w-6xl mx-auto'>
        <BrowserRouter>
          <Routes>
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Register />} /> {/* Temporarily set Register as default */}
          </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App