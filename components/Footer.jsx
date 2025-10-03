// src/components/Footer.js
import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>🎨 Art Supply Calculator</h3>
            <p>Your one-stop solution for art material calculations and purchases.</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/products">Products</a></li>
              <li><a href="/cart">Shopping Cart</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <p>Email: info@artsupply.com</p>
            <p>Phone: (555) 123-ARTY</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Art Supply Calculator. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;