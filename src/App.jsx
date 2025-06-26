import React from 'react'
import './App.css'
import { Toaster } from 'react-hot-toast'
import ScrollToTop from './components/scrollTop/Scrollontop'
import { Route, Routes } from 'react-router-dom'
import AboutUs from './pages/aboutUs/AboutUs'
import Layout from './components/layout/Layout'
import Hompage from './pages/Hompage/Hompage'

function App() {

  return (
    <>
      <Toaster />
      <ScrollToTop />
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<Hompage />} />
          <Route path='/about' element={<AboutUs />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
