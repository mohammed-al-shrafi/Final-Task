import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Header.css';

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <header className="header">
        <div className="header-container">
          <Link to="/" className="logo">رواد</Link>
          <nav className="nav">
            <Link to="/">الرئيسية</Link>
            <Link to="/services">خدماتنا</Link>
            <Link to="/about">من نحن</Link>
            <Link to="/contact">تواصل معنا</Link>
            <Link to="/contact" className="cta-button">استشارة مجانا !</Link>
          </nav>
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(true)}>
            ☰
          </button>
        </div>
      </header>

      <div className={`mobile-nav ${mobileMenuOpen ? 'active' : ''}`}>
        <div className="mobile-nav-header">
          <div className="logo">رواد</div>
          <button className="mobile-nav-close" onClick={() => setMobileMenuOpen(false)}>✕</button>
        </div>
        <div className="mobile-nav-links">
          <Link to="/">الرئيسية</Link>
          <Link to="/services">خدماتنا</Link>
          <Link to="/about">من نحن</Link>
          <Link to="/contact">تواصل معنا</Link>
          <Link to="/contact" className="cta-button">استشارة مجانا !</Link>
        </div>
      </div>
      {mobileMenuOpen && (
        <div 
          className="mobile-overlay"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  );
}

export default Header;
