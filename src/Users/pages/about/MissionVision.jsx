// src/Users/pages/about/MissionVision.jsx
import React from 'react';
import './AboutUs.css';

const MissionVision = () => {
  return (
    <div className="mission-page">
      <div className="page-header">
        <h1>Mission & Vision</h1>
      </div>
      
      <div className="mission-vision-container">
        <div className="mission-card">
          <h2>Our Mission</h2>
          <p>To provide quality commodities at affordable prices to our campus community 
             while fostering a culture of excellence and innovation.</p>
        </div>
        
        <div className="vision-card">
          <h2>Our Vision</h2>
          <p>To be the leading campus-based sales platform in Kenya, known for quality, 
             affordability, and exceptional service.</p>
        </div>
        
        <div className="values-card">
          <h2>Our Values</h2>
          <ul>
            <li>Quality First</li>
            <li>Affordable Prices</li>
            <li>Customer Satisfaction</li>
            <li>Innovation</li>
            <li>Community Focus</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MissionVision;
