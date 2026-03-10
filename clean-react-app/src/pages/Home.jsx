import React from 'react';
import HeroSection from '../components/HeroSection/HeroSection';
import FeatureCard from '../components/FeatureCard/FeatureCard';
import Carousel from '../components/Carousel/Carousel';

const features = [
  { title: "Lorem Ipsum", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.", icon: "🧩" },
  { title: "Lorem Ipsum 2", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.", icon: "📐" },
  { title: "Lorem Ipsum 3", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.", icon: "✨" }
];

const carouselSlides = [
  { title: "Lorem Ipsum 1", description: "Excepteur sint occaecat cupidatat non proident.", color: "linear(to-r, blue.700, blue.500)" },
  { title: "Lorem Ipsum 2", description: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur.", color: "linear(to-r, teal.600, teal.400)" },
  { title: "Lorem Ipsum 3", description: "Neque porro quisquam est, qui dolorem ipsum.", color: "linear(to-r, gray.700, gray.500)" }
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
          <h2 className="section-title">Lorem Ipsum Dolor</h2>
          <Carousel items={carouselSlides} />
        </div>
      </div>
    </div>
  );
};

export default Home;
