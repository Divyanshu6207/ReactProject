import React from 'react';
import HeroSection from '../components/HeroSection/HeroSection';
import FeatureCard from '../components/FeatureCard/FeatureCard';
import Carousel from '../components/Carousel/Carousel';

const features = [
  {
    title: '🧩 JSX — HTML in JavaScript',
    description: 'JSX lets you write HTML-like syntax inside JavaScript. Every component in this project (Navbar, HeroSection, FeatureCard) returns JSX. Use {} to embed any JS expression — variables, functions, or ternaries — directly inside the markup.',
    icon: '🧩',
  },
  {
    title: '🛣️ React Router',
    description: 'React Router enables multi-page navigation without reloading the browser. BrowserRouter wraps the app in main.jsx, Routes + Route in App.jsx map URLs to pages, and NavLink in Navbar highlights the active page automatically.',
    icon: '🛣️',
  },
  {
    title: '❓ Conditional Rendering',
    description: 'React can show or hide elements based on conditions. In Carousel.jsx, a guard clause (if !items return null) prevents crashes on empty data. Indicator dots use a ternary to add the "active" CSS class only to the current slide.',
    icon: '❓',
  },
];

const carouselSlides = [
  {
    title: '⚛️ useState — Managing State',
    description:
      'Used in Carousel.jsx to track the current slide index. useState(0) gives us currentIndex and setCurrentIndex. Every time the user clicks Next/Prev or the timer fires, setCurrentIndex updates the value and React re-renders the carousel to show the new slide.',
    color: 'linear-gradient(135deg, #1e40af, #3b82f6)',
  },
  {
    title: '⏰ useEffect — Side Effects',
    description:
      'Used in Carousel.jsx to set up a 5-second auto-slide timer using setInterval. The cleanup function (return () => clearInterval) stops the timer when the component unmounts, preventing memory leaks.',
    color: 'linear-gradient(135deg, #0d9488, #2dd4bf)',
  },
  {
    title: '📦 Props & .map() — Data Flow',
    description:
      'Used in Home.jsx where a features array is mapped to FeatureCard components. Each card receives title, description, and icon as props via the spread operator {...f}. Props flow one-way from parent to child, keeping components reusable.',
    color: 'linear-gradient(135deg, #7c3aed, #a78bfa)',
  },
];

const Home = () => {
  return (
    <div>
      <HeroSection />

      <div className="container section">
        <div className="grid-3">
          {features.map((f, i) => <FeatureCard key={i} {...f} />)}
        </div>

        <div style={{ marginTop: '60px' }}>
          <h2 className="section-title">Key React Concepts Used</h2>
          <Carousel items={carouselSlides} />
        </div>
      </div>
    </div>
  );
};

export default Home;
