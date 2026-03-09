import React from 'react';
import './StudentProfileCards.css';

const StudentProfileCards = ({ students }) => {
  const topStudents = [
    {
      id: 1,
      name: 'Rovan Hossam',
      percentage: 99.88,
      rank: 1,
      badge: '🥇',
      color: '#10b981',
    },
    {
      id: 2,
      name: 'Rony Beyablo',
      percentage: 98.17,
      rank: 2,
      badge: '🥈',
      color: '#667eea',
    },
    {
      id: 3,
      name: 'Adam Hisham',
      percentage: 97.32,
      rank: 3,
      badge: '🥉',
      color: '#f59e0b',
    },
  ];

  return (
    <div className="student-profiles">
      <div className="profiles-header">
        <h3>Top Students</h3>
      </div>

      <div className="profiles-grid">
        {topStudents.map((student) => (
          <div key={student.id} className="profile-card" style={{ borderLeftColor: student.color }}>
            <div className="profile-badge">{student.badge}</div>
            
            <div className="profile-avatar">
              <div className="avatar-placeholder">👤</div>
            </div>

            <div className="profile-info">
              <h4 className="profile-name">{student.name}</h4>
              <div className="profile-stats">
                <div className="stat-circle">
                  <div className="stat-circle-inner">
                    <p>{student.percentage}%</p>
                  </div>
                </div>
              </div>
              <p className="profile-rank">Rank #{student.rank}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentProfileCards;
