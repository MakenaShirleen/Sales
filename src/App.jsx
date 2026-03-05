// src/App.jsx
import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import { ToastProvider } from './context/ToastContext';
import ToastContainer from './components/ui/ToastContainer';
import router from './routes/Router';
import './App.css';

function App() {
  return (
    <ToastProvider>
      <ShopProvider>
        <RouterProvider router={router} />
        <ToastContainer />
      </ShopProvider>
    </ToastProvider>
  );
}

export default App;
