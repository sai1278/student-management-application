import React from 'react';
import '../styles/KeyMetrics.css';

const KeyMetrics = () => {
  const metrics = [
    { label: 'Pass Rate', value: 82, color: '#10b981' },
    { label: 'Present Students', value: 78, color: '#667eea' },
    { label: 'Excellent Grade', value: 45, color: '#f59e0b' },
  ];

  return (
    <div className="key-metrics-card">
      <h2 className="metrics-title">Key Performance Metrics</h2>
      
      <div className="metrics-list">
        {metrics.map((metric, idx) => (
          <div key={idx} className="metric-row">
            <div className="metric-info">
              <span className="metric-label">{metric.label}</span>
              <span className="metric-value">{metric.value}%</span>
            </div>
            <div className="metric-bar">
              <div 
                className="metric-progress" 
                style={{ 
                  width: `${metric.value}%`,
                  backgroundColor: metric.color 
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="metrics-footer">
        <button className="view-details-btn">View Detailed Analytics →</button>
      </div>
    </div>
  );
};

export default KeyMetrics;
