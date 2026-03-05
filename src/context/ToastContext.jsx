// src/context/ToastContext.jsx
import React, { createContext, useState, useContext, useCallback, useRef } from 'react';

const ToastContext = createContext();

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const toastCounter = useRef(0);
  const recentToasts = useRef(new Map()); // Track recent toasts by message

  const showToast = useCallback((message, type = 'success', duration = 3000) => {
    // Prevent duplicate toasts with the same message within 1 second
    const now = Date.now();
    const lastShown = recentToasts.current.get(message);
    
    if (lastShown && now - lastShown < 1000) {
      console.log('Prevented duplicate toast:', message);
      return;
    }

    // Update last shown time
    recentToasts.current.set(message, now);
    
    // Clean up old entries every 10 seconds
    setTimeout(() => {
      recentToasts.current.forEach((timestamp, msg) => {
        if (now - timestamp > 10000) {
          recentToasts.current.delete(msg);
        }
      });
    }, 10000);

    const id = toastCounter.current++;
    
    setToasts(prev => [...prev, { 
      id, 
      message, 
      type, 
      timestamp: now 
    }]);

    // Set timeout to remove toast
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id));
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }, []);

  const value = {
    showToast,
    removeToast,
    toasts
  };

  return (
    <ToastContext.Provider value={value}>
      {children}
    </ToastContext.Provider>
  );
};
