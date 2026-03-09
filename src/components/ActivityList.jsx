import React from 'react';
import './ActivityList.css';

const ActivityList = () => {
  const activities = [
    { id: 1, name: 'Elimination Game', date: 'Oct 29, 2021', icon: '🎮' },
    { id: 2, name: 'Freshman Orientation', date: 'Oct 28, 2021', icon: '👥' },
    { id: 3, name: 'Spring Sports Rally', date: 'Oct 27, 2021', icon: '🏃' },
  ];

  return (
    <div className="activity-card">
      <div className="activity-header">
        <h3>Activities & Events</h3>
        <a href="#" className="view-all">View All →</a>
      </div>

      <div className="activity-list">
        {activities.map((activity) => (
          <div key={activity.id} className="activity-item">
            <div className="activity-icon">{activity.icon}</div>
            <div className="activity-info">
              <p className="activity-name">{activity.name}</p>
              <p className="activity-date">{activity.date}</p>
            </div>
            <div className="activity-arrow">→</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityList;
