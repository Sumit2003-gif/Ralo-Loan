import { useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Footer from './Pages/Footer'
import About from './Pages/About'
import Blog from './Pages/Blog'
import BlogPostPage from './Components/BlogDetail'
import Contact from './Pages/Contact'
import ScrollToTop from './Components/ScrollTop'

function App() {
  return (
    <div>
      <ScrollToTop/>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/blog' element={<Blog/>}/>
        <Route path='/blog/:id' element={<BlogPostPage/>}/>
        <Route path='/contact' element={<Contact/>}/>

      </Routes>
      <Footer/>
    </div>
  )
}

export default App
