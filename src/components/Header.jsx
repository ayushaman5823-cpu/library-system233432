import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <strong>The Living Archive</strong>
        </div>
        <nav className="nav-links">
          <Link to="/books">Catalog</Link>
          <a href="#">Services</a>
          <a href="#">About</a>
        </nav>
        <div className="header-actions">
           <Link to="/login" className="login-link">Log in</Link>
           <Link to="/login"><button className="get-started-btn">Access Dashboard</button></Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
