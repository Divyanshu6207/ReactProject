import React from 'react';

const About = () => {
  return (
    <div className="container section" style={{ textAlign: 'center' }}>
      <h1 className="section-title">About Us</h1>
      <div style={{ maxWidth: '680px', margin: '0 auto' }}>
        <p style={{ fontSize: '16px', color: '#64748b', lineHeight: '1.8' }}>
          <strong>ReactPOC</strong> is a beginner-friendly React proof-of-concept app built to
          demonstrate core React concepts in a real, working project. It features multi-page
          routing, a dynamic carousel, reusable components, and a clean responsive design —
          all built using <strong>React 18</strong> + <strong>Vite</strong>.
        </p>
      </div>
    </div>
  );
};

export default About;
