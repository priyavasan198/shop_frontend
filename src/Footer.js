import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-section">
          <h3>SHOPPING ZONE</h3>
          <p>Your one-stop destination for trending Men & Women fashion, footwear, and accessories at unbeatable prices.</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop All</Link>
          <Link to="/category">Categories</Link>
          <Link to="/profile">My Profile</Link>
        </div>

        <div className="footer-section">
          <h4>Customer Care</h4>
          <p>Free Shipping on All Orders</p>
          <p>Easy 7-Day Exchange Policy</p>
          <p>Cash on Delivery Available</p>
        </div>

        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>Phone: +91 866XXXX009</p>
          <p>Location: Tamil Nadu, India</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Shopping Zone. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
