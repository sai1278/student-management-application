import React from 'react';
import '../styles/SchoolInfo.css';

const SchoolInfo = () => {
  return (
    <div className="school-info-card">
      <div className="info-header">
        <h3>School Information</h3>
      </div>

      <div className="info-section">
        <h4 className="section-title">📍 Location</h4>
        <p className="info-text">123 Education Street, Smart City, SC 12345</p>
      </div>

      <div className="info-section">
        <h4 className="section-title">📞 Contact</h4>
        <p className="info-text">+1 (555) 123-4567</p>
        <p className="info-text">info@smartschool.edu</p>
      </div>

      <div className="info-section">
        <h4 className="section-title">👨‍💼 Principal</h4>
        <p className="info-text">Dr. John Anderson</p>
      </div>

      <div className="info-section">
        <h4 className="section-title">🏫 School Stats</h4>
        <div className="stats-mini">
          <div className="mini-stat">
            <span className="mini-stat-value">2005</span>
            <span className="mini-stat-label">Founded</span>
          </div>
          <div className="mini-stat">
            <span className="mini-stat-value">1200+</span>
            <span className="mini-stat-label">Students</span>
          </div>
        </div>
      </div>

      <div className="info-footer">
        <button className="edit-info-btn">✏️ Edit Information</button>
      </div>
    </div>
  );
};

export default SchoolInfo;
