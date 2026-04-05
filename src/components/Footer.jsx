import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-left">
          <div className="footer-logo">The Living Archive</div>
          <p className="copyright">&copy; {new Date().getFullYear()} The Living Archive. Created as a modern library system.</p>
        </div>
        <div className="footer-right">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Library Ethics</a>
          <a href="#">Accessibility</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
