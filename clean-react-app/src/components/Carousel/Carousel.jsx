import React, { useState, useEffect } from 'react';
import './Carousel.css';

const SLIDE_COLORS = {
  'linear(to-r, blue.700, blue.500)': 'linear-gradient(to right, #1e40af, #3b82f6)',
  'linear(to-r, teal.600, teal.400)': 'linear-gradient(to right, #0d9488, #2dd4bf)',
  'linear(to-r, gray.700, gray.500)': 'linear-gradient(to right, #374151, #6b7280)',
};

const Carousel = ({ items }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => setCurrentIndex(i => (i === items.length - 1 ? 0 : i + 1));
  const prevSlide = () => setCurrentIndex(i => (i === 0 ? items.length - 1 : i - 1));

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [items.length]);

  if (!items || items.length === 0) return null;

  return (
    <div className="carousel-container">
      <div
        className="carousel-track"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {items.map((item, index) => (
          <div
            key={index}
            className="carousel-slide"
            style={{ background: SLIDE_COLORS[item.color] || item.color || '#1a2b4a' }}
          >
            <div className="carousel-text">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      <button className="carousel-btn prev-btn" onClick={prevSlide}>&#10094;</button>
      <button className="carousel-btn next-btn" onClick={nextSlide}>&#10095;</button>

      <div className="carousel-indicators">
        {items.map((_, i) => (
          <button
            key={i}
            className={`indicator-dot${i === currentIndex ? ' active' : ''}`}
            onClick={() => setCurrentIndex(i)}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
