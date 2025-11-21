import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from "./Layout/Layout";
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import InfoPage from './pages/InfoPage';
import Blog from './pages/Blog';

const App = () => {
  return (
     <Routes>
      <Route path="/" element={<Layout/>}>
        <Route path='home' element={<Home/>}></Route>
        <Route path='about' element={<About/>}></Route>
        <Route path='contact' element={<Contact/>}></Route>
        <Route path='info' element={<InfoPage/>}></Route>
        <Route path='blog' element={<Blog/>}></Route>
      </Route>
     </Routes>
  )
}

export default App