import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About Us</h3>
            <p>Món ngon được phục vụ mỗi ngày</p>
          </div>
          <div className="footer-section">
            <h3>Contact</h3>
            <p>Email: info@fooddelivery.com</p>
            <p>Phone: 0322-09-JQK</p>
          </div>
          <div className="footer-section">
            <h3>Follow Us</h3>
            <p>Facebook | Instagram | Twitter</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 CHODO FOOD. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
