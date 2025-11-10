import React from 'react';
import '../styles/Topbar.css';
import { useNavigate } from 'react-router-dom';
const Topbar = ({ isSidebarOpen }) => {
  const navigate=useNavigate();
  const reDirect =()=>{
      // Clear login session
    localStorage.removeItem('admin_logged_in');
    localStorage.removeItem('admin_username');
    navigate('/admin'); // Go back to login
  }
  return (
    <div className={`topbar ${isSidebarOpen ? 'topbar-open' : 'topbar-closed'}`}>
      <h1>Dashboard</h1>
      <button className="logout-button" onClick={reDirect}>Logout</button>
    </div>
  );
};

export default Topbar;
