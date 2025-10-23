import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header-section">
      <div className="container">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">
              <img src="https://img.icons8.com/fluency/32/link.png" alt="Logo" /> Shortener
            </Link>
            <ul className="nav-menu">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/features">Features</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;