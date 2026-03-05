// src/Users/pages/locations/CampusStore.jsx
import React from 'react';
import './Locations.css';

const CampusStore = () => {
  return (
    <div className="location-detail-page">
      <div className="page-header">
        <h1>Campus Store</h1>
      </div>
      
      <div className="location-detail-content">
        <div className="location-info">
          <h2>Location</h2>
          <p>Inside the main campus, next to the cafeteria</p>
          
          <h2>Hours of Operation</h2>
          <p>Monday - Friday: 8:00 AM - 7:00 PM</p>
          <p>Saturday: 9:00 AM - 3:00 PM</p>
          <p>Sunday: Closed</p>
          
          <h2>Contact</h2>
          <p>Phone: +254 7XX XXX XXX</p>
          <p>Email: campus.store@dkut.ac.ke</p>
          
          <h2>Available Products</h2>
          <ul>
            <li>Stationery</li>
            <li>Books</li>
            <li>Snacks & Beverages</li>
            <li>Campus Merchandise</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CampusStore;
