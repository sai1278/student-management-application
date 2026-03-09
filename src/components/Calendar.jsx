import React, { useState } from 'react';
import './Calendar.css';

const Calendar = ({ selectedMonth, setSelectedMonth }) => {
  const [selectedYear] = useState(2024);
  
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const monthsPerRow = 4;

  return (
    <div className="calendar-card">
      <div className="calendar-header">
        <h3>Calendar {selectedYear}</h3>
      </div>
      
      <div className="months-grid">
        {months.map((month, index) => (
          <button
            key={index}
            className={`month-btn ${selectedMonth === index + 1 ? 'active' : ''}`}
            onClick={() => setSelectedMonth(index + 1)}
          >
            {month.slice(0, 3)}
          </button>
        ))}
      </div>

      <div className="calendar-footer">
        <p>{months[selectedMonth - 1]} {selectedYear}</p>
      </div>
    </div>
  );
};

export default Calendar;
