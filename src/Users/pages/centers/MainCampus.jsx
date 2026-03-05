// src/Users/pages/centers/MainCampus.jsx
import React from 'react';
import './Centers.css';

const MainCampus = () => {
  return (
    <div className="center-detail-page">
      <div className="page-header">
        <h1>Main Campus Center</h1>
      </div>
      
      <div className="center-detail-content">
        <div className="center-info">
          <h2>Location</h2>
          <p>Main University Complex, Ground Floor</p>
          
          <h2>Hours of Operation</h2>
          <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
          <p>Saturday: 9:00 AM - 2:00 PM</p>
          <p>Sunday: Closed</p>
          
          <h2>Contact</h2>
          <p>Phone: +254 7XX XXX XXX</p>
          <p>Email: main.campus@dkut.ac.ke</p>
          
          <h2>Available Products</h2>
          <ul>
            <li>Stationery</li>
            <li>Books</li>
            <li>Electronics</li>
            <li>Campus Merchandise</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MainCampus;
