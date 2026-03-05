// src/context/CenterContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import { useToast } from './ToastContext';

const CenterContext = createContext();

export const useCenter = () => {
  const context = useContext(CenterContext);
  if (!context) {
    throw new Error('useCenter must be used within a CenterProvider');
  }
  return context;
};

export const CenterProvider = ({ children }) => {
  const { showToast } = useToast();
  
  // Initial centers data - Your 4 actual centers
  const [centers, setCenters] = useState(() => {
    const savedCenters = localStorage.getItem('centers');
    return savedCenters ? JSON.parse(savedCenters) : [
      {
        id: 1,
        name: 'Institute of Tourism and Hospitality Management (IToHM)',
        shortName: 'IToHM',
        location: 'Main Campus, Tourism Complex',
        description: 'Professional hospitality supplies, catering equipment, and tourism merchandise',
        image: '/images/centers/itohm.jpg',
        status: 'open',
        hours: 'Mon-Fri: 8:00 AM - 5:00 PM',
        phone: '+254 712 345 678',
        email: 'itohm.sales@dkut.ac.ke',
        productCount: 38,
        featured: true,
        categories: ['Catering', 'Hospitality', 'Tourism', 'Kitchenware']
      },
      {
        id: 2,
        name: 'Farm',
        shortName: 'Farm',
        location: 'University Farm, Agricultural Complex',
        description: 'Fresh farm produce, dairy products, and agricultural supplies',
        image: '/images/centers/farm.jpg',
        status: 'open',
        hours: 'Mon-Sat: 7:00 AM - 6:00 PM',
        phone: '+254 723 456 789',
        email: 'farm.sales@dkut.ac.ke',
        productCount: 52,
        featured: true,
        categories: ['Fresh Produce', 'Dairy', 'Honey', 'Plants']
      },
      {
        id: 3,
        name: 'Software Development Centre (SDC)',
        shortName: 'SDC',
        location: 'Engineering Complex, 2nd Floor',
        description: 'Tech gadgets, software, programming books, and SDC merchandise',
        image: '/images/centers/sdc.jpg',
        status: 'open',
        hours: 'Mon-Fri: 9:00 AM - 7:00 PM',
        phone: '+254 734 567 890',
        email: 'sdc.sales@dkut.ac.ke',
        productCount: 45,
        featured: true,
        categories: ['Electronics', 'Software', 'Books', 'Merchandise']
      },
      {
        id: 4,
        name: 'DeKUT Sales Outlet',
        shortName: 'Outlet',
        location: 'Student Centre, Ground Floor',
        description: 'General merchandise, stationery, snacks, and university branded items',
        image: '/images/centers/outlet.jpg',
        status: 'open',
        hours: 'Mon-Fri: 8:00 AM - 6:00 PM, Sat: 9:00 AM - 2:00 PM',
        phone: '+254 745 678 901',
        email: 'outlet.sales@dkut.ac.ke',
        productCount: 67,
        featured: true,
        categories: ['Stationery', 'Snacks', 'Branded Items', 'General']
      }
    ];
  });

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('centers', JSON.stringify(centers));
  }, [centers]);

  // Add new center
  const addCenter = (centerData) => {
    const newCenter = {
      id: Date.now(),
      ...centerData,
      productCount: 0,
      status: 'open',
      featured: false
    };
    setCenters(prev => [...prev, newCenter]);
    showToast('Center added successfully', 'success');
  };

  // Update center
  const updateCenter = (centerId, updatedData) => {
    setCenters(prev => prev.map(center => 
      center.id === centerId ? { ...center, ...updatedData } : center
    ));
    showToast('Center updated successfully', 'success');
  };

  // Delete center
  const deleteCenter = (centerId) => {
    setCenters(prev => prev.filter(center => center.id !== centerId));
    showToast('Center deleted', 'warning');
  };

  // Toggle center status (open/closed)
  const toggleCenterStatus = (centerId) => {
    setCenters(prev => prev.map(center => 
      center.id === centerId 
        ? { ...center, status: center.status === 'open' ? 'closed' : 'open' }
        : center
    ));
    const center = centers.find(c => c.id === centerId);
    showToast(`${center?.name} is now ${center?.status === 'open' ? 'closed' : 'open'}`, 'info');
  };

  // Get center by ID
  const getCenterById = (centerId) => {
    return centers.find(c => c.id === parseInt(centerId));
  };

  // Get center by short name
  const getCenterByShortName = (shortName) => {
    return centers.find(c => c.shortName === shortName);
  };

  const value = {
    centers,
    addCenter,
    updateCenter,
    deleteCenter,
    toggleCenterStatus,
    getCenterById,
    getCenterByShortName
  };

  return (
    <CenterContext.Provider value={value}>
      {children}
    </CenterContext.Provider>
  );
};
