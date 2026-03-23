import React, { useState } from 'react';
import './Sidebar.css';

const Sidebar = ({ currentPage, setCurrentPage }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const menuItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'students', label: 'Students', icon: '👨‍🎓' },
    { id: 'teachers', label: 'Teachers', icon: '👨‍🏫' },
    { id: 'parents', label: 'Parents', icon: '👨‍👩‍👧' },
    { id: 'events', label: 'Events', icon: '📅' },
    { id: 'exams', label: 'Exams', icon: '📝' },
    { id: 'assistant', label: 'Assistant', icon: '🤖' },
  ];

  return (
    <aside className={`sidebar ${isExpanded ? 'expanded' : 'collapsed'}`}>
      <div className="sidebar-header">
        <div className="logo">
          {isExpanded ? '🎓 SmartSchool' : '🎓'}
        </div>
        <button 
          className="toggle-btn"
          onClick={() => setIsExpanded(!isExpanded)}
          title={isExpanded ? 'Collapse' : 'Expand'}
        >
          {isExpanded ? '◀' : '▶'}
        </button>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`menu-item ${currentPage === item.id ? 'active' : ''}`}
            onClick={() => setCurrentPage(item.id)}
            title={isExpanded ? '' : item.label}
          >
            <span className="menu-icon">{item.icon}</span>
            {isExpanded && <span className="menu-label">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="avatar">👤</div>
          {isExpanded && (
            <div className="user-info">
              <p className="user-name">Admin</p>
              <p className="user-role">School Manager</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
