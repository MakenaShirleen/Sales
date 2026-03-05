// src/routes/Router.jsx
import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import AdminLayout from '../layouts/AdminLayout';
import UserLayout from '../layouts/UserLayout';
import HomePage from '../Users/pages/HomePage';
import LoginPage from '../Users/pages/LoginPage';
import AdminLogin from '../Users/components/admin/AdminLogin';
import AdminDashboard from '../Users/components/admin/AdminDashboard';

// About pages
import AboutUs from '../Users/pages/about/AboutUs';
import OurStory from '../Users/pages/about/OurStory';
import MissionVision from '../Users/pages/about/MissionVision';
import OurTeam from '../Users/pages/about/OurTeam';

// Centers pages
import Centers from '../Users/pages/centers/Centers';
import MainCampus from '../Users/pages/centers/MainCampus';
import BusinessCenter from '../Users/pages/centers/BusinessCenter';
import InnovationHub from '../Users/pages/centers/InnovationHub';

// Locations pages
import Locations from '../Users/pages/locations/Locations';
import CampusStore from '../Users/pages/locations/CampusStore';
import DowntownStore from '../Users/pages/locations/DowntownStore';
import OnlineStore from '../Users/pages/locations/OnlineStore';

// Contact and Shop
import Contact from '../Users/pages/contact/Contact';
import Shop from '../Users/pages/shop/Shop';

// Protected route loader
const protectedLoader = () => {
  const admin = localStorage.getItem('admin');
  if (!admin) {
    throw new Response("Unauthorized", { status: 401 });
  }
  return { admin: JSON.parse(admin) };
};

// Create and export the router
const router = createBrowserRouter([
  {
    path: "/",
    element: <UserLayout />,
    children: [
      {
        index: true,
        element: <HomePage />
      },
      {
        path: "login",
        element: <LoginPage />
      },
      // About routes
      {
        path: "about",
        children: [
          {
            index: true,
            element: <AboutUs />
          },
          {
            path: "story",
            element: <OurStory />
          },
          {
            path: "mission",
            element: <MissionVision />
          },
          {
            path: "team",
            element: <OurTeam />
          }
        ]
      },
      // Centers routes
      {
        path: "centers",
        children: [
          {
            index: true,
            element: <Centers />
          },
          {
            path: "main",
            element: <MainCampus />
          },
          {
            path: "business",
            element: <BusinessCenter />
          },
          {
            path: "innovation",
            element: <InnovationHub />
          }
        ]
      },
      // Locations routes
      {
        path: "locations",
        children: [
          {
            index: true,
            element: <Locations />
          },
          {
            path: "campus",
            element: <CampusStore />
          },
          {
            path: "downtown",
            element: <DowntownStore />
          },
          {
            path: "online",
            element: <OnlineStore />
          }
        ]
      },
      // Contact route
      {
        path: "contact",
        element: <Contact />
      },
      // Shop route
      {
        path: "shop",
        element: <Shop />
      }
    ]
  },
  {
    path: "/admin",
    children: [
      {
        path: "login",
        element: <AdminLogin />
      },
      {
        path: "dashboard",
        loader: protectedLoader,
        element: <AdminDashboard />,
        errorElement: <Navigate to="/admin/login" replace />
      }
    ]
  },
  {
    path: "*",
    element: <Navigate to="/" replace />
  }
]);

export default router;
