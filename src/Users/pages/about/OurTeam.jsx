// src/Users/pages/about/OurTeam.jsx
import React from 'react';
import './AboutUs.css';

const OurTeam = () => {
  const team = [
    { name: 'Dr. Jane Mwangi', role: 'Director', image: '/images/team/team1.jpg' },
    { name: 'John Kimani', role: 'Sales Manager', image: '/images/team/team2.jpg' },
    { name: 'Sarah Wanjiku', role: 'Operations Lead', image: '/images/team/team3.jpg' },
    { name: 'Peter Ochieng', role: 'Customer Service', image: '/images/team/team4.jpg' },
  ];

  return (
    <div className="team-page">
      <div className="page-header">
        <h1>Our Team</h1>
        <p>Meet the dedicated team behind DeKUT Sales</p>
      </div>
      
      <div className="team-grid">
        {team.map((member, index) => (
          <div key={index} className="team-card">
            <div className="team-image">
              <img src={member.image} alt={member.name} />
            </div>
            <h3>{member.name}</h3>
            <p>{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurTeam;
