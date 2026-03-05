// src/Users/pages/locations/DowntownStore.jsx
import React from 'react';
import './Locations.css';

const DowntownStore = () => {
  return (
    <div className="location-detail-page">
      <div className="page-header">
        <h1>Downtown Store</h1>
      </div>
      
      <div className="location-detail-content">
        <div className="location-info">
          <h2>Location</h2>
          <p>Nyeri town center, opposite the bus station</p>
          
          <h2>Hours of Operation</h2>
          <p>Monday - Saturday: 9:00 AM - 6:00 PM</p>
          <p>Sunday: 10:00 AM - 2:00 PM</p>
          
          <h2>Contact</h2>
          <p>Phone: +254 7XX XXX XXX</p>
          <p>Email: downtown.store@dkut.ac.ke</p>
          
          <h2>Available Products</h2>
          <ul>
            <li>Office Supplies</li>
            <li>Electronics</li>
            <li>Books & Magazines</li>
            <li>Gift Items</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DowntownStore;
