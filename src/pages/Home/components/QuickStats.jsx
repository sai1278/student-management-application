-import React from 'react';
import '../styles/QuickStats.css';

const QuickStats = () => {
  const stats = [
    {
      id: 1,
      icon: '📚',
      label: 'Total Classes',
      value: '24',
      trend: '+2 this month',
      trendUp: true,
      color: '#667eea'
    },
    {
      id: 2,
      icon: '✅',
      label: 'Attendance Rate',
      value: '92.5%',
      trend: '+1.2% today',
      trendUp: true,
      color: '#10b981'
    },
    {
      id: 3,
      icon: '📊',
      label: 'Avg Performance',
      value: '78.3%',
      trend: '-0.5% this week',
      trendUp: false,
      color: '#f59e0b'
    },
    {
      id: 4,
      icon: '👥',
      label: 'New Enrollments',
      value: '12',
      trend: '3 pending',
      trendUp: true,
      color: '#ec4899'
    }
  ];

  return (
    <div className="quick-stats">
      {stats.map((stat) => (
        <div key={stat.id} className="quick-stat-card">
          <div className="stat-icon" style={{ color: stat.color }}>
            {stat.icon}
          </div>
          <div className="stat-content">
            <p className="stat-label">{stat.label}</p>
            <p className="stat-value">{stat.value}</p>
          </div>
          <div className={`stat-trend ${stat.trendUp ? 'up' : 'down'}`}>
            {stat.trendUp ? '📈' : '📉'} {stat.trend}
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuickStats;
