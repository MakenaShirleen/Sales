// src/layouts/UserLayout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../Users/components/navigation/Header';
import Footer from '../Users/components/navigation/Footer';

const UserLayout = () => {
  return (
    <div className="user-layout">
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default UserLayout;
