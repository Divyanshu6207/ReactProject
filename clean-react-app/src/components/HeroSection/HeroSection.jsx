import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="container">
        <h1 className="hero-title">
          React <span>POC Demo</span>
        </h1>
        <p className="hero-subtitle">
          A hands-on proof-of-concept app showcasing core React concepts — components, hooks, routing, and more — all in one clean project.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
