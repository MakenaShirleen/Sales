// src/Users/pages/locations/OnlineStore.jsx
import React from 'react';
import './Locations.css';

const OnlineStore = () => {
  return (
    <div className="location-detail-page">
      <div className="page-header">
        <h1>Online Store</h1>
      </div>
      
      <div className="location-detail-content">
        <div className="location-info">
          <h2>Shop Online 24/7</h2>
          <p>Visit our online store to shop from anywhere, anytime.</p>
          
          <h2>Delivery Options</h2>
          <ul>
            <li>Campus pickup: Free</li>
            <li>Local delivery (Nyeri): KSh 150</li>
            <li>Nationwide shipping: KSh 500</li>
          </ul>
          
          <h2>Payment Methods</h2>
          <ul>
            <li>M-Pesa</li>
            <li>Credit/Debit Card</li>
            <li>Bank Transfer</li>
          </ul>
          
          <h2>Contact</h2>
          <p>Email: online.sales@dkut.ac.ke</p>
          <p>Website: shop.dkut.ac.ke</p>
        </div>
      </div>
    </div>
  );
};

export default OnlineStore;
