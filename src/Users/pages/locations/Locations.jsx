// src/Users/pages/locations/Locations.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Locations.css';

const Locations = () => {
  return (
    <div className="locations-page">
      <div className="page-header">
        <h1>Store Locations</h1>
        <p>Find a store near you</p>
      </div>
      
      <div className="locations-grid">
        <Link to="/locations/campus" className="location-card">
          <h3>Campus Store</h3>
          <p>Inside the main campus</p>
        </Link>
        <Link to="/locations/downtown" className="location-card">
          <h3>Downtown Store</h3>
          <p>Nyeri town center</p>
        </Link>
        <Link to="/locations/online" className="location-card">
          <h3>Online Store</h3>
          <p>Shop from anywhere</p>
        </Link>
      </div>
    </div>
  );
};

export default Locations;
