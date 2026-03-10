import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-text">
          &copy; {new Date().getFullYear()} All rights reserved. Made by{' '}
          <span className="footer-name">Divyanshu Darshan</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
