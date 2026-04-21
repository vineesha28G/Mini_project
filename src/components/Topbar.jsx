import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PAGE_TITLES = {
  '/dashboard': '📊 Dashboard',
  '/profile': '👤 My Profile',
  '/data-entry': '📝 Data Entry',
  '/reports': '📄 Reports',
  '/admin': '⚙️ Admin Panel',
};

const Topbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [theme, setTheme] = useState(localStorage.getItem('fapd_theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('fapd_theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  const title = PAGE_TITLES[location.pathname] || 'FAPD';

  return (
    <div className="topbar">
      <div>
        <div className="topbar-title">{title}
          <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
      </div>
      <div className="topbar-actions">
        <div className="icon-btn" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)', letterSpacing: '0.04em' }}>
          {user?.department?.split(' ')[0]}
        </div>
        <button className="icon-btn" onClick={toggleTheme} title="Toggle theme">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <button className="logout-btn" onClick={logout}>Sign Out</button>
      </div>
    </div>
  );
};

export default Topbar;
