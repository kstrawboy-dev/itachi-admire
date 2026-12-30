import React from 'react';
import { useNavigate } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import '../styles/DeviceList.css';

const DeviceList = ({ devices }) => {
  const navigate = useNavigate();

  const formatLastSeen = (timestamp) => {
    if (!timestamp) return 'Never';
    const date = new Date(timestamp);
    const now = new Date();
    const diff = Math.floor((now - date) / 1000); // seconds

    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  return (
    <div className="device-list">
      {devices.length === 0 ? (
        <div className="empty-state">
          <p>No devices registered yet</p>
        </div>
      ) : (
        devices.map(device => (
          <div 
            key={device.id} 
            className="device-card"
            onClick={() => navigate(`/device/${device.id}`)}
          >
            <div className="device-header">
              <h3>{device.model || 'Unknown Device'}</h3>
              <StatusBadge online={device.online} />
            </div>
            <div className="device-info">
              <p><strong>ID:</strong> {device.id}</p>
              <p><strong>OS:</strong> Android {device.os_version || 'Unknown'}</p>
              <p><strong>Last Seen:</strong> {formatLastSeen(device.last_seen)}</p>
            </div>
            <div className="device-permissions">
              {device.permissions && Object.entries(device.permissions).map(([perm, granted]) => (
                <span 
                  key={perm} 
                  className={`permission-badge ${granted ? 'granted' : 'denied'}`}
                  title={perm.split('.').pop()}
                >
                  {granted ? '✓' : '✗'}
                </span>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default DeviceList;
