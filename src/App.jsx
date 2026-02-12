import React from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AuthLayout from './layout/AuthLayout';
import DashBoardLayout from './layout/DashBoardLayout';
import Navbar from './layout/components/Navbar';
import Home from './pages/Home';
import Footer from './layout/components/Footer';
import About from './pages/About';
import ProjectList from './pages/ProjectList';
import ProjectDetail from './pages/ProjectDetail';
import Award from './pages/Award';
import CSR from './pages/CSR';
import Sustainability from "./pages/Sustainability"
import ChannelPartner from "./pages/ChannelPartner.jsx"
import Career from './pages/Career.jsx';
import GetInTouch from './pages/GetInTouch.jsx';
import BlogDetail from './pages/BlogDetail.jsx';
import Communication from './pages/Communication.jsx';


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/project" element={<ProjectList />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
        <Route path="/award" element={<Award />} />
        <Route path="/csr" element={<CSR />} />
        <Route path='/sustainability' element={<Sustainability />} />
        <Route path='/channel-partner' element={<ChannelPartner />} />
        <Route path='/career' element={<Career />} />
        <Route path='/contact-us' element={<GetInTouch />} />
        <Route path='/blog/:id' element={<BlogDetail />} />
        <Route path='/communication' element={<Communication />} />


      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App