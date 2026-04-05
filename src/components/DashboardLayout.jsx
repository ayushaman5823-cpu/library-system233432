import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Users, ArrowLeftRight, Settings, LogOut } from 'lucide-react';
import './DashboardLayout.css';

function DashboardLayout() {
  const navLinks = [
    { to: '/dashboard', label: 'Overview', icon: <LayoutDashboard size={20} /> },
    { to: '/books', label: 'Books Catalog', icon: <BookOpen size={20} /> },
    { to: '/users', label: 'Members', icon: <Users size={20} /> },
    { to: '/transactions', label: 'Issue / Return', icon: <ArrowLeftRight size={20} /> },
  ];

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">The Living Archive</div>
          <p className="sidebar-subtitle">Librarian Portal</p>
        </div>
        
        <nav className="sidebar-nav">
          {navLinks.map((link) => (
            <NavLink 
              key={link.to} 
              to={link.to} 
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <span className="sidebar-icon">{link.icon}</span>
              <span className="sidebar-label">{link.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <NavLink to="/settings" className="sidebar-link">
            <span className="sidebar-icon"><Settings size={20} /></span>
            <span className="sidebar-label">Settings</span>
          </NavLink>
          <NavLink to="/" className="sidebar-link logout">
            <span className="sidebar-icon"><LogOut size={20} /></span>
            <span className="sidebar-label">Log out</span>
          </NavLink>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <div className="topbar-search">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="Search by book, member, or ID..." />
          </div>
          <div className="topbar-user">
            <div className="user-avatar">AD</div>
            <div className="user-info">
               <span className="user-name">Admin</span>
               <span className="user-role">Administrator</span>
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default DashboardLayout;
