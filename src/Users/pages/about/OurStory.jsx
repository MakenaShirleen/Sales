// src/Users/pages/about/OurStory.jsx
import React from 'react';
import './AboutUs.css';

const OurStory = () => {
  return (
    <div className="story-page">
      <div className="page-header">
        <h1>Our Story</h1>
      </div>
      
      <div className="story-content">
        <div className="story-timeline">
          <div className="timeline-item">
            <h3>2015 - The Beginning</h3>
            <p>Started as a small student initiative to provide affordable supplies on campus.</p>
          </div>
          <div className="timeline-item">
            <h3>2018 - Official Launch</h3>
            <p>DeKUT Sales was officially launched by the university administration.</p>
          </div>
          <div className="timeline-item">
            <h3>2022 - Expansion</h3>
            <p>Expanded to multiple centers across all campus locations.</p>
          </div>
          <div className="timeline-item">
            <h3>2026 - Today</h3>
            <p>Serving thousands of customers with quality products at affordable prices.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurStory;
