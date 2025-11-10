import React, { useEffect, useState } from 'react';
import '../styles/Footer.css';

const Footer = () => {
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopButton(window.scrollY > 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      <footer className="footer">
        <div className="footer-columns">
          <div className="footer-col logo-tagline">
            <h2>MyLogo</h2>
            <p>Empowering digital experiences.</p>
          </div>

          <div className="footer-col">
            <h4>Pages</h4>
            <ul>
              <li>Home</li>
              <li>About</li>
              <li>Services</li>
              <li>Contact</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Address</h4>
            <p>123 Tech Street,<br />City, Country<br />ZIP 456789</p>
          </div>

          <div className="footer-col">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="#">FB</a>
              <a href="#">TW</a>
              <a href="#">IG</a>
              <a href="#">LN</a>
            </div>
          </div>
        </div>

        <div className="footer-line">
          <a href="#" >Terms & Conditions</a> | <a href="#">Privacy Policy</a>
        </div>

        <div className="footer-bottom">
          © 2025 All Rights Reserved.
        </div>
      </footer>

      <a href="https://wa.me/1234567890" className="whatsapp-icon" target="_blank" rel="noreferrer">
       <img src="images/home/banner/whatsapp.png" alt="icon not found" />
      </a>

      {showTopButton && (
        <button className="scroll-top-button" onClick={scrollToTop}>
          ⬆
        </button>
      )}
    </>
  );
};

export default Footer;
