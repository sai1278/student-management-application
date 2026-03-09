import React from 'react';
import './StatCard.css';

const StatCard = ({ icon, label, value, color }) => {
  return (
    <div className="stat-card">
      <div className="stat-border" style={{ borderLeftColor: color }}></div>
      <div className="stat-content">
        <div className="stat-icon" style={{ color }}>{icon}</div>
        <div className="stat-info">
          <p className="stat-label">{label}</p>
          <p className="stat-value">{value}</p>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
