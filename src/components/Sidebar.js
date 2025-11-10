import React from 'react';
import { Link } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import '../styles/Sidebar.css';

const DashboardSidebar = ({ isOpen, toggleSidebar }) => {
  return (
    <div className={`dash-sidebar ${isOpen ? 'open' : 'closed'}`}>
      <span className="dash-sidebar-toggle" onClick={toggleSidebar}>
        {isOpen ? <FaChevronLeft size={18} /> : <FaChevronRight size={18} />}
      </span>

      {isOpen && (
        <>
          <h2 className="dash-sidebar-title">Menu</h2>
          <ul className="dash-sidebar-list">
            <li><Link to="/dashboard" className="dash-sidebar-link">Dashboard</Link></li>
            <li><Link to="/dashboard/news" className="dash-sidebar-link">News</Link></li>
             <li><Link to="/dashboard/schedule" className="dash-sidebar-link">Schedule</Link></li>
            <li><Link to="/dashboard/contact" className="dash-sidebar-link">Contact</Link></li>
          </ul>
        </>
      )}
    </div>
  );
};

export default DashboardSidebar;
