import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <NavLink to="/" className="navbar-logo">
          React<span>POC</span>
        </NavLink>
        <ul className="nav-menu">
          <li><NavLink to="/" className={({ isActive }) => `nav-links${isActive ? ' active' : ''}`}>Home</NavLink></li>
          <li><NavLink to="/about" className={({ isActive }) => `nav-links${isActive ? ' active' : ''}`}>About</NavLink></li>
          <li><NavLink to="/contact" className={({ isActive }) => `nav-links${isActive ? ' active' : ''}`}>Contact Us</NavLink></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
