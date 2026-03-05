// src/Users/pages/centers/InnovationHub.jsx
import React from 'react';
import './Centers.css';

const InnovationHub = () => {
  return (
    <div className="center-detail-page">
      <div className="page-header">
        <h1>Innovation Hub</h1>
      </div>
      
      <div className="center-detail-content">
        <div className="center-info">
          <h2>Location</h2>
          <p>At the innovation and incubation center, Next to Library</p>
          
          <h2>Hours of Operation</h2>
          <p>Monday - Friday: 9:00 AM - 7:00 PM</p>
          <p>Saturday: 10:00 AM - 3:00 PM</p>
          <p>Sunday: Closed</p>
          
          <h2>Contact</h2>
          <p>Phone: +254 7XX XXX XXX</p>
          <p>Email: innovation.hub@dkut.ac.ke</p>
          
          <h2>Available Products</h2>
          <ul>
            <li>Tech Accessories</li>
            <li>Arduino Kits</li>
            <li>3D Printing Supplies</li>
            <li>Innovation Merchandise</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default InnovationHub;
