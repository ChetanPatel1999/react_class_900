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
import Courses from './pages/Courses.jsx'
import CoursesDetail from './pages/CoursesDetail.jsx'
import Nav2 from './components/Nav2.jsx'
const App = () => {
  return (
    <div className='box'>
      <Navbar />
      <Nav2/>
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
        <Route path='/courses' element={<Courses />} />
        <Route path='/courses/:course_name' element={<CoursesDetail />} />
      </Routes>
    </div>
  )
}

export default App
