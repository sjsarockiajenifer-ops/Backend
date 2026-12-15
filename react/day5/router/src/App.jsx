import React from 'react'
import Home from './pages/Home'
import About from './pages/About'
import { Routes,Route } from 'react-router-dom'
import Content from './pages/Content'
const App = () => {
  return (
   <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='about' element={<About/>}/>
    <Route path='content' element={<Content/>}/>
   </Routes>
  )
}

export default App
