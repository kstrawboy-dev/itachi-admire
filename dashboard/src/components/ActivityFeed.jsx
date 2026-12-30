import React from 'react';
import '../styles/ActivityFeed.css';

const ActivityFeed = ({ activities }) => {
  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  const getActionColor = (action) => {
    const colors = {
      'command_sent': '#00d9ff',
      'device_registered': '#4caf50',
      'device_connected': '#00d9ff',
      'device_disconnected': '#ff9800',
      'permission_granted': '#4caf50',
      'permission_denied': '#ff2e63'
    };
    return colors[action] || '#a0a0a0';
  };

  return (
    <div className="activity-feed">
      {activities.length === 0 ? (
        <div className="empty-state">
          <p>No activity recorded</p>
        </div>
      ) : (
        activities.map(activity => (
          <div key={activity.id} className="activity-item">
            <div 
              className="activity-indicator"
              style={{ backgroundColor: getActionColor(activity.action) }}
            ></div>
            <div className="activity-content">
              <p className="activity-action">{activity.action.replace(/_/g, ' ').toUpperCase()}</p>
              <p className="activity-device">Device: {activity.deviceId}</p>
              {activity.details && (
                <p className="activity-details">
                  {JSON.stringify(activity.details)}
                </p>
              )}
              <p className="activity-time">{formatTimestamp(activity.timestamp)}</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default ActivityFeed;
