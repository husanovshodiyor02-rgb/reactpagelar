import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from "./Layout/Layout";
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import InfoPage from './pages/InfoPage';
import Blog from './pages/Blog';
import DetailHome from "./pages/DetailHome";
import DetailAbout from "./pages/DetailAbout";
import DetailContact from "./pages/DetailContact";
import DetailInfo from "./pages/DetailInfo";
import DetailBlog from "./pages/DetailBlog";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />}></Route>
        <Route path="about" element={<About />}></Route>
        <Route path="contact" element={<Contact />}></Route>
        <Route path="info" element={<InfoPage />}></Route>
        <Route path="blog" element={<Blog />}></Route>
        <Route path="/product/:id" element={<DetailHome />} />
        <Route path="/recipe/:id" element={<DetailAbout />} />
        <Route path="/contact/:id" element={<DetailContact />} />
        <Route path="/info/:id" element={<DetailInfo />} />
        <Route path="/blog/:id" element={<DetailBlog />} />
      </Route>
    </Routes>
  );
}

export default App