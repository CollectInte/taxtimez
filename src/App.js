import React,{useState,useEffect,useRef} from 'react';
import { BrowserRouter as Router, Routes, Route,useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import Services from './components/Services';
import Dashboard from './components/Dashboard';
import DashboardHome from './components/DashboardHome';
import DashboardNews from './components/DashboardNews';
import DashboardContact from './components/DashboardContact';
import BookSchedule from './components/BookSchedule';
import Admin from './components/Admin';
const Layout = () => {
  const location=useLocation();
  const hideDashboard= (location.pathname === '/dashboard') || (location.pathname === '/dashboard/news') || (location.pathname === '/dashboard/contact') || (location.pathname === '/dashboard/schedule') || (location.pathname === '/admin');
  // Show popup once on initial render
  
  
  return (
    <>
      { !hideDashboard && <Header /> }
      
      <main style={{ minHeight: '80vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
           <Route path="/admin" element={<Admin />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/dashboard/*" element={<Dashboard />}>
          
            <Route index element={<DashboardHome />} />
            <Route path="news" element={<DashboardNews />} />
              <Route path="schedule" element={<BookSchedule />} />
            <Route path="contact" element={<DashboardContact />} />
          </Route>
        </Routes>
      </main>

     { !hideDashboard && <Footer /> } 
    </> 
  );
};
const App =()=>{
  return (
    <Router>
      <Layout />
    </Router>
  )
}
export default App;
