// src/Users/components/admin/AdminDashboard.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate, useLoaderData } from 'react-router-dom';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const navigate = useNavigate();
  
  // Get admin data from loader
  const loaderData = useLoaderData();
  const admin = loaderData?.admin;

  useEffect(() => {
    // Update time every second
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('admin');
    navigate('/admin/login');
  };

  return (
    <div className="admin-dashboard">
      {/* Top Navigation Bar */}
      <nav className="dashboard-nav">
        <div className="nav-brand">
          <h2>DeKUT Sales Admin</h2>
        </div>
        <div className="nav-info">
          <div className="admin-info">
            <span className="admin-email">{admin?.email || 'Admin'}</span>
            <span className="admin-role">{admin?.role || 'Administrator'}</span>
          </div>
          <div className="nav-time">
            {currentTime.toLocaleDateString()} {currentTime.toLocaleTimeString()}
          </div>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="dashboard-content">
        {/* Welcome Section */}
        <div className="welcome-section">
          <h1>Welcome back, {admin?.role || 'Admin'}!</h1>
          <p>Here's what's happening with your store today.</p>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-details">
              <h3>Total Sales</h3>
              <p className="stat-value">KSh 0</p>
              <p className="stat-change positive">+0% from yesterday</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-details">
              <h3>Products</h3>
              <p className="stat-value">0</p>
              <p className="stat-change">0 low in stock</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🛒</div>
            <div className="stat-details">
              <h3>Orders</h3>
              <p className="stat-value">0</p>
              <p className="stat-change">0 pending</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-details">
              <h3>Customers</h3>
              <p className="stat-value">0</p>
              <p className="stat-change">+0 this month</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="action-buttons">
            <button className="action-btn">➕ Add Product</button>
            <button className="action-btn">📝 New Order</button>
            <button className="action-btn">📊 View Reports</button>
            <button className="action-btn">⚙️ Settings</button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="recent-activity">
          <h2>Recent Orders</h2>
          <table className="activity-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="5" className="no-data">No orders yet</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
