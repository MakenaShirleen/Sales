// src/Users/pages/centers/Centers.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Centers.css';

const Centers = () => {
  return (
    <div className="centers-page">
      <div className="page-header">
        <h1>Our Centers</h1>
        <p>Find a DeKUT Sales center near you</p>
      </div>
      
      <div className="centers-grid">
        <Link to="/centers/main" className="center-card">
          <h3>Main Campus</h3>
          <p>Located at the main university complex</p>
        </Link>
        <Link to="/centers/business" className="center-card">
          <h3>Business Center</h3>
          <p>Near the School of Business</p>
        </Link>
        <Link to="/centers/innovation" className="center-card">
          <h3>Innovation Hub</h3>
          <p>At the innovation and incubation center</p>
        </Link>
      </div>
    </div>
  );
};

export default Centers;
