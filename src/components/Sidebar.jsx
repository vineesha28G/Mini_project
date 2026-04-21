import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NAV = [
  { path: '/dashboard', icon: '📊', label: 'Dashboard', roles: ['ADMIN','HOD','FACULTY'] },
  { path: '/profile',   icon: '👤', label: 'Profile',   roles: ['ADMIN','HOD','FACULTY'] },
  { path: '/data-entry',icon: '📝', label: 'Data Entry', roles: ['ADMIN','FACULTY'] },
  { path: '/reports',   icon: '📄', label: 'Reports',   roles: ['ADMIN','HOD','FACULTY'] },
  { path: '/admin',     icon: '⚙️', label: 'Admin',     roles: ['ADMIN'] },
];

const ROLE_COLOR = { ADMIN: '#ef4444', HOD: '#f59e0b', FACULTY: '#10b981' };

const Sidebar = () => {
  const { user, logout } = useAuth();

  return (
    <div className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">🎓</div>
        <div>
          <div className="brand-text">FAPD</div>
          <div className="brand-sub">Academic Dashboard</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {NAV.filter(n => n.roles.includes(user?.role)).map(n => (
          <NavLink key={n.path} to={n.path}
            className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}
          >
            <span className="nav-icon">{n.icon}</span>
            <span>{n.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="role-badge-sidebar">
          <div className="avatar-sm">{user?.name?.charAt(0)}</div>
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <div className="name" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</div>
            <div className="role" style={{ color: ROLE_COLOR[user?.role] }}>{user?.role}</div>
          </div>
          <button onClick={logout} title="Logout" style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.1rem', color: 'var(--text2)' }}>🚪</button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
