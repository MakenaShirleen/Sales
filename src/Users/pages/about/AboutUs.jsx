// src/Users/pages/about/AboutUs.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-page">
      <div className="page-header">
        <h1>About DeKUT Sales</h1>
        <p>Providing quality commodities at affordable prices to our campus community</p>
      </div>
      
      <div className="about-content">
        <div className="about-section">
          <h2>Who We Are</h2>
          <p>DeKUT Sales is the official sales platform for Dedan Kimathi University of Technology, 
             offering a wide range of products and services to students, staff, and the community.</p>
        </div>
        
        <div className="about-links">
          <Link to="/about/story" className="about-card">
            <h3>Our Story</h3>
            <p>Learn about our journey and how we started</p>
          </Link>
          <Link to="/about/mission" className="about-card">
            <h3>Mission & Vision</h3>
            <p>Our goals and aspirations for the future</p>
          </Link>
          <Link to="/about/team" className="about-card">
            <h3>Our Team</h3>
            <p>Meet the people behind DeKUT Sales</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
