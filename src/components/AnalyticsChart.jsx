import React from 'react';

const AnalyticsChart = ({ data, type = 'line' }) => {
  const maxValue = Math.max(...data.map(item => Object.values(item)[1]));
  
  if (type === 'line') {
    return (
      <div className="h-64 flex items-end gap-2">
        {data.map((item, index) => {
          const key = Object.keys(item)[0];
          const value = Object.values(item)[1];
          const height = (value / maxValue) * 100;
          
          return (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div className="flex-1 flex items-end mb-2">
                <div
                  className="w-full bg-gradient-to-t from-accent to-primary rounded-t"
                  style={{ height: `${height}%`, minHeight: '4px' }}
                />
              </div>
              <div className="text-xs text-text-secondary">{item[key]}</div>
            </div>
          );
        })}
      </div>
    );
  }

  if (type === 'bar') {
    return (
      <div className="h-64 flex items-end gap-2">
        {data.map((item, index) => {
          const key = Object.keys(item)[0];
          const value = Object.values(item)[1];
          const height = (value / maxValue) * 100;
          
          return (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div className="flex-1 flex items-end mb-2">
                <div
                  className="w-full bg-gradient-to-t from-green-500 to-accent rounded-t"
                  style={{ height: `${height}%`, minHeight: '4px' }}
                />
              </div>
              <div className="text-xs text-text-secondary">{item[key]}</div>
            </div>
          );
        })}
      </div>
    );
  }

  return null;
};

export default AnalyticsChart;