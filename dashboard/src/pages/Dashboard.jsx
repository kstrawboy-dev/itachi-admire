import React, { useState, useEffect } from 'react';
import { ref, onValue } from 'firebase/database';
import { database } from '../firebase/config';
import DeviceList from '../components/DeviceList';
import ActivityFeed from '../components/ActivityFeed';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [devices, setDevices] = useState([]);
  const [activities, setActivities] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    online: 0,
    offline: 0
  });

  useEffect(() => {
    // listen to devices
    const devicesRef = ref(database, 'devices');
    const unsubscribeDevices = onValue(devicesRef, (snapshot) => {
      const data = snapshot.val() || {};
      const deviceList = Object.keys(data).map(id => ({
        id,
        ...data[id]
      }));
      setDevices(deviceList);

      // calculate stats
      const online = deviceList.filter(d => d.online).length;
      setStats({
        total: deviceList.length,
        online,
        offline: deviceList.length - online
      });
    });

    // listen to activity logs
    const logsRef = ref(database, 'activity_logs');
    const unsubscribeLogs = onValue(logsRef, (snapshot) => {
      const data = snapshot.val() || {};
      const activityList = [];
      
      Object.keys(data).forEach(deviceId => {
        Object.keys(data[deviceId]).forEach(logId => {
          activityList.push({
            id: logId,
            deviceId,
            ...data[deviceId][logId]
          });
        });
      });

      // sort by timestamp descending
      activityList.sort((a, b) => b.timestamp - a.timestamp);
      setActivities(activityList.slice(0, 20)); // last 20 activities
    });

    return () => {
      unsubscribeDevices();
      unsubscribeLogs();
    };
  }, []);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>ITACHI ADMIRE Dashboard</h1>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Devices</h3>
            <p className="stat-value">{stats.total}</p>
          </div>
          <div className="stat-card online">
            <h3>Online</h3>
            <p className="stat-value">{stats.online}</p>
          </div>
          <div className="stat-card offline">
            <h3>Offline</h3>
            <p className="stat-value">{stats.offline}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="devices-section">
          <h2>Connected Devices</h2>
          <DeviceList devices={devices} />
        </div>

        <div className="activity-section">
          <h2>Recent Activity</h2>
          <ActivityFeed activities={activities} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
