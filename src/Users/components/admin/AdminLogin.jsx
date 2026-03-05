// src/Users/components/admin/AdminLogin.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminLogin.css';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Demo admin credentials with roles
  const demoAdmins = [
    { email: 'admin@dkut.ac.ke', password: 'admin123', role: 'Super Admin' },
    { email: 'sales@dkut.ac.ke', password: 'sales2026', role: 'Sales Manager' },
    { email: 'inventory@dkut.ac.ke', password: 'inventory2026', role: 'Inventory Manager' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      const admin = demoAdmins.find(
        admin => admin.email === email && admin.password === password
      );

      if (admin) {
        // Store admin info
        localStorage.setItem('admin', JSON.stringify({
          email: admin.email,
          role: admin.role,
          loggedIn: true,
          loginTime: new Date().toISOString()
        }));
        
        // Redirect to dashboard
        navigate('/admin/dashboard');
      } else {
        setError('Invalid email or password');
      }
      setLoading(false);
    }, 1000);
  };

  // Quick fill demo credentials
  const fillDemoCredentials = (type) => {
    if (type === 'admin') {
      setEmail('admin@dkut.ac.ke');
      setPassword('admin123');
    } else if (type === 'sales') {
      setEmail('sales@dkut.ac.ke');
      setPassword('sales2026');
    } else if (type === 'inventory') {
      setEmail('inventory@dkut.ac.ke');
      setPassword('inventory2026');
    }
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-card">
        <div className="login-header">
          <h2>Admin Login</h2>
          <p>DeKUT Sales Management System</p>
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              disabled={loading}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              disabled={loading}
            />
          </div>
          
          <button 
            type="submit" 
            className="login-btn"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        
        <div className="demo-section">
          <p className="demo-title">Demo Credentials:</p>
          <div className="demo-buttons">
            <button 
              type="button" 
              className="demo-btn admin"
              onClick={() => fillDemoCredentials('admin')}
              disabled={loading}
            >
              Admin
            </button>
            <button 
              type="button" 
              className="demo-btn sales"
              onClick={() => fillDemoCredentials('sales')}
              disabled={loading}
            >
              Sales
            </button>
            <button 
              type="button" 
              className="demo-btn inventory"
              onClick={() => fillDemoCredentials('inventory')}
              disabled={loading}
            >
              Inventory
            </button>
          </div>
          <div className="demo-details">
            <p><strong>Admin:</strong> admin@dkut.ac.ke / admin123</p>
            <p><strong>Sales:</strong> sales@dkut.ac.ke / sales2026</p>
            <p><strong>Inventory:</strong> inventory@dkut.ac.ke / inventory2026</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
