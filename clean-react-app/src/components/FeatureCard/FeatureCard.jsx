import React from 'react';
import './FeatureCard.css';

const FeatureCard = ({ title, description, icon }) => {
  return (
    <div className="feature-card">
      <span className="card-icon">{icon}</span>
      <h3 className="card-title">{title}</h3>
      <p className="card-text">{description}</p>
    </div>
  );
};

export default FeatureCard;
