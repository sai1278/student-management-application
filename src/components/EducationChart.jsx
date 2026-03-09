import React from 'react';
import './EducationChart.css';

const EducationChart = () => {
  const data = [
    { label: 'Primary School', value: 90, color: '#667eea', percentage: 25 },
    { label: 'Elementary School', value: 145, color: '#f59e0b', percentage: 40 },
    { label: 'Preschool School', value: 88, color: '#10b981', percentage: 35 },
  ];

  const maxValue = 150;

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3>Educational Stage</h3>
      </div>

      <div className="chart-bars">
        {data.map((item, index) => (
          <div key={index} className="chart-item">
            <div className="chart-label">
              <span className="label-text">{item.label}</span>
              <span className="label-value">{item.value}</span>
            </div>
            <div className="chart-bar-container">
              <div
                className="chart-bar"
                style={{
                  width: `${(item.value / maxValue) * 100}%`,
                  background: `linear-gradient(90deg, ${item.color} 0%, ${item.color}dd 100%)`,
                }}
              ></div>
            </div>
            <span className="chart-percentage">{item.percentage}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationChart;
