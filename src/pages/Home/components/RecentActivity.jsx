import React from 'react';
import '../styles/RecentActivity.css';

const RecentActivity = () => {
  const activities = [
    {
      id: 1,
      type: 'enrollment',
      title: 'New Student Enrolled',
      description: 'Sarah Johnson joined Grade 5-A',
      time: '2 hours ago',
      icon: '➕'
    },
    {
      id: 2,
      type: 'exam',
      title: 'Exam Results Published',
      description: 'Mid-term exam results for Grade 4 posted',
      time: '5 hours ago',
      icon: '📋'
    },
    {
      id: 3,
      type: 'achievement',
      title: 'Achievement Unlocked',
      description: 'Class 5-B achieved 100% attendance this month',
      time: '1 day ago',
      icon: '🏆'
    },
    {
      id: 4,
      type: 'event',
      title: 'School Event Scheduled',
      description: 'Annual sports day scheduled for April 15',
      time: '2 days ago',
      icon: '📅'
    }
  ];

  return (
    <div className="recent-activity-card">
      <h2 className="activity-title">Recent Activity</h2>
      
      <div className="activity-timeline">
        {activities.map((activity) => (
          <div key={activity.id} className="activity-item">
            <div className="activity-marker" style={{
              backgroundColor: 
                activity.type === 'enrollment' ? '#667eea' :
                activity.type === 'exam' ? '#10b981' :
                activity.type === 'achievement' ? '#f59e0b' : '#ec4899'
            }}>
              {activity.icon}
            </div>
            <div className="activity-content">
              <h4 className="activity-title-text">{activity.title}</h4>
              <p className="activity-description">{activity.description}</p>
              <p className="activity-time">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="activity-footer">
        <button className="view-all-btn">View All Activities →</button>
      </div>
    </div>
  );
};

export default RecentActivity;
