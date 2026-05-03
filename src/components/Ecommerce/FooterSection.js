import React from 'react';
import { Link } from 'react-router-dom';
import './FooterSection.css';

function FooterSection() {
  return (
    <footer className="footer-section">
      <div className="container-bold">
        <div className="footer-content">
          <div className="footer-column">
            <h3>NEXUS</h3>
            <p>Premium business solutions for the modern enterprise.</p>
            <div className="social-links">
              <a href="#" aria-label="Twitter">Twitter</a>
              <a href="#" aria-label="LinkedIn">LinkedIn</a>
              <a href="#" aria-label="Facebook">Facebook</a>
            </div>
          </div>

          <div className="footer-column">
            <h4>PRODUCTS</h4>
            <ul>
              <li><Link to="#products">All Products</Link></li>
              <li><Link to="#pricing">Pricing</Link></li>
              <li><Link to="#features">Features</Link></li>
              <li><Link to="#solutions">Solutions</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>COMPANY</h4>
            <ul>
              <li><Link to="#about">About Us</Link></li>
              <li><Link to="#blog">Blog</Link></li>
              <li><Link to="#careers">Careers</Link></li>
              <li><Link to="#contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>LEGAL</h4>
            <ul>
              <li><Link to="#privacy">Privacy Policy</Link></li>
              <li><Link to="#terms">Terms of Service</Link></li>
              <li><Link to="#cookies">Cookie Policy</Link></li>
              <li><Link to="#security">Security</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 NEXUS. All rights reserved.</p>
          <p>Crafted with precision for enterprise excellence.</p>
        </div>
      </div>
    </footer>
  );
}

export default FooterSection;
