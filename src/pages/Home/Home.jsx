import React from 'react';
import './Home.css';
import WelcomeCard from './components/WelcomeCard';
import QuickStats from './components/QuickStats';
import KeyMetrics from './components/KeyMetrics';
import RecentActivity from './components/RecentActivity';
import SchoolInfo from './components/SchoolInfo';

const Home = () => {
  return (
    <div className="home-page">
      {/* Welcome Section */}
      <WelcomeCard />

      {/* Quick Stats Overview */}
      <QuickStats />

      {/* Main Content Grid */}
      <div className="home-grid">
        {/* Left Column */}
        <div className="home-left">
          <KeyMetrics />
          <RecentActivity />
        </div>

        {/* Right Column */}
        <div className="home-right">
          <SchoolInfo />
        </div>
      </div>
    </div>
  );
};

export default Home;
