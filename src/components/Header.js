import React, { useState } from 'react';
import '../styles/Header.css';

const Header = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleDropdown = () => setShowDropdown(!showDropdown);
  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <img src="/images/home/banner/tax-timez-logo.jpeg" alt="Logo" />
        </div>

        <div className="hamburger" onClick={toggleMenu}>
          {menuOpen ? (
            <span className="close-icon">&#10005;</span> // X mark
          ) : (
            <span className="hamburger-icon">&#9776;</span> // ☰
          )}
        </div>

        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <ul className="nav-list" onClick={closeMenu}>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li
              className="dropdown"
              onClick={(e) => {
                e.stopPropagation();
                toggleDropdown();
              }}
            >
              <a href="#services">Services ▾</a>
              {showDropdown && (
                <ul className="dropdown-menu">
                  <li><a href="/service1">Registration/Licences</a></li>
                  <li><a href="/service2">Filings</a></li>
                  <li><a href="/service3">Auditing</a></li>
                  <li><a href="/service4">Certification</a></li>
                  <li><a href="/service5">Others</a></li>
                </ul>
              )}
            </li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
