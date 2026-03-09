import React, { useState } from 'react';
import './Dashboard.css';
import StatCard from '../components/StatCard';
import Calendar from '../components/Calendar';
import EducationChart from '../components/EducationChart';
import ActivityList from '../components/ActivityList';
import StudentProfileCards from '../components/StudentProfileCards';

const Dashboard = ({ students }) => {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);

  // Dashboard stats data
  const stats = [
    { icon: '🏫', label: 'Schools', value: 69, color: '#ef4444' },
    { icon: '👨‍🏫', label: 'Teachers', value: 88, color: '#f59e0b' },
    { icon: '👨‍🎓', label: 'Students', value: 90, color: '#667eea' },
    { icon: '👨‍👩‍👧', label: 'Parents', value: 128, color: '#10b981' },
  ];

  return (
    <div className="dashboard">
      {/* Welcome Header */}
      <div className="dashboard-header">
        <div className="dashboard-title">
          <h1>Welcome to Other Level's Smart Schools</h1>
          <div className="school-badge">School Year 2021-2022</div>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="stats-grid">
        {stats.map((stat) => (
          <StatCard
            key={stat.label}
            icon={stat.icon}
            label={stat.label}
            value={stat.value}
            color={stat.color}
          />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="dashboard-content">
        {/* Left Column */}
        <div className="dashboard-left">
          <Calendar selectedMonth={selectedMonth} setSelectedMonth={setSelectedMonth} />
          <ActivityList />
        </div>

        {/* Right Column */}
        <div className="dashboard-right">
          <EducationChart />
          <StudentProfileCards students={students} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
