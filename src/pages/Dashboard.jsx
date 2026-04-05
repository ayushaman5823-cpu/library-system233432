import React from 'react';
import { Book, Users, ArrowUpRight, ArrowDownRight, Clock } from 'lucide-react';
import './Dashboard.css';

function Dashboard() {
  const metrics = [
    { title: 'Total Books', value: '4,208', icon: <Book size={24} />, trend: '+12 this week', positive: true },
    { title: 'Issued Books', value: '843', icon: <ArrowUpRight size={24} />, trend: '+5% vs last month', positive: true },
    { title: 'Available Books', value: '3,365', icon: <ArrowDownRight size={24} />, trend: 'Healthy inventory', positive: true },
    { title: 'Total Members', value: '1,204', icon: <Users size={24} />, trend: '+24 new students', positive: true },
  ];

  const recentActivity = [
    { id: 1, action: 'Issued', book: 'The Golden Age of Print', user: 'Sarah Jenkins', time: '2 hours ago', status: 'active' },
    { id: 2, action: 'Returned', book: 'Ethical Archiving', user: 'Michael Chen', time: '4 hours ago', status: 'completed' },
    { id: 3, action: 'Overdue', book: 'Urban Architecture', user: 'Emma Watson', time: '1 day ago', status: 'error' },
    { id: 4, action: 'Added', book: 'Modern Minimalist Design', user: 'Admin', time: '2 days ago', status: 'completed' },
  ];

  return (
    <div className="dashboard-overview">
      <div className="dashboard-header">
        <h1 className="page-title">Overview</h1>
        <p className="page-subtitle">Welcome back, Admin. Here's what's happening today.</p>
      </div>

      <div className="metrics-grid">
        {metrics.map((metric, i) => (
          <div className="metric-card" key={i}>
            <div className="metric-header">
              <h3 className="metric-title">{metric.title}</h3>
              <div className="metric-icon">{metric.icon}</div>
            </div>
            <p className="metric-value">{metric.value}</p>
            <p className={`metric-trend ${metric.positive ? 'positive' : ''}`}>
               {metric.trend}
            </p>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="recent-activity-card">
          <div className="card-header">
            <h3>Recent Activity</h3>
            <button className="view-all-btn">View All</button>
          </div>
          <div className="activity-list">
            {recentActivity.map((activity) => (
              <div className="activity-item" key={activity.id}>
                <div className={`activity-indicator ${activity.status}`}></div>
                <div className="activity-details">
                  <p className="activity-text">
                    <strong>{activity.action}</strong> <em>{activity.book}</em> by {activity.user}
                  </p>
                  <p className="activity-time">
                    <Clock size={12} /> {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
