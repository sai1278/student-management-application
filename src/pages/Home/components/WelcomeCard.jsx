import React from 'react';
import '../styles/WelcomeCard.css';

const WelcomeCard = () => {
  const currentHour = new Date().getHours();
  let greeting = 'Good Morning';
  let icon = '🌅';

  if (currentHour >= 12 && currentHour < 18) {
    greeting = 'Good Afternoon';
    icon = '☀️';
  } else if (currentHour >= 18) {
    greeting = 'Good Evening';
    icon = '🌙';
  }

  return (
    <div className="welcome-card">
      <div className="welcome-content">
        <div className="greeting-section">
          <h1 className="greeting-text">
            <span className="greeting-icon">{icon}</span>
            {greeting}
          </h1>
          <p className="greeting-subtitle">Welcome back to Smart Schools Management</p>
        </div>
        <div className="welcome-stats">
          <div className="stat-item">
            <span className="stat-number">2024-25</span>
            <span className="stat-label">School Year</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">90</span>
            <span className="stat-label">Total Students</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">88</span>
            <span className="stat-label">Teachers</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeCard;
