import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './EcommerceNav.css';

function EcommerceNav({ cartCount }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar-ecommerce">
      <div className="container-bold navbar-content">
        <div className="navbar-logo">
          <Link to="/ecommerce">NEXUS</Link>
        </div>

        <button 
          className="hamburger-menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`navbar-links ${isOpen ? 'active' : ''}`}>
          <Link to="/ecommerce">HOME</Link>
          <Link to="/products">PRODUCTS</Link>
          <Link to="/about">ABOUT</Link>
          <Link to="/contact">CONTACT</Link>
        </div>

        <div className="navbar-actions">
          <button className="search-btn">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="8.5" cy="8.5" r="7.5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M13 13l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
          <Link to="/cart" className="cart-btn">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M2 2h1.5l2.5 10h11l2.5-10h1.5M6 14.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0M14.5 14.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default EcommerceNav;
