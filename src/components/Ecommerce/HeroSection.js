import React from 'react';
import { Link } from 'react-router-dom';
import './HeroSection.css';

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            PREMIUM<br />
            <span className="accent">SOLUTIONS</span><br />
            FOR YOUR BUSINESS
          </h1>
          <p className="hero-description">
            Discover our curated collection of professional-grade products and services designed to elevate your enterprise.
          </p>
          <Link to="/products" className="btn-primary hero-btn">
            EXPLORE NOW
          </Link>
        </div>
        <div className="hero-visual">
          <div className="hero-shape"></div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
