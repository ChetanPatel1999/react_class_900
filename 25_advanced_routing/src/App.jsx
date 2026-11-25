import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Product from './pages/Product'
import Navbar from './components/Navbar'
import NotFound from './pages/NotFound'
import Man from './pages/Man'
import Women from './pages/Women'
import Kids from './pages/Kids'
const App = () => {
  return (
    <div className='box'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/product' element={<Product />} >
          <Route path='man' element={<Man />} />
          <Route path='women' element={<Women />} />
          <Route path='kid' element={<Kids />} />
        </Route>
        {/* <Route path='/product/man' element={<Man />} />
        <Route path='/product/women' element={<Women />} /> */}
        <Route path='*' element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default App
