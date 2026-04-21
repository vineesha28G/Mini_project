import React from 'react';
import { useAuth } from '../context/AuthContext';

const ROLE_COLOR = { ADMIN: '#ef4444', HOD: '#f59e0b', FACULTY: '#10b981' };

const Profile = () => {
  const { user } = useAuth();
  const color = ROLE_COLOR[user?.role] || '#6366f1';

  return (
    <div className="page-enter" style={{ maxWidth: 600, margin: '0 auto' }}>
      <h2 className="section-title">My Profile</h2>
      
      <div className="glass-card" style={{ textAlign: 'center', padding: '2.5rem 2rem' }}>
        {/* Avatar */}
        <div style={{
          width: 100, height: 100, borderRadius: '30px', margin: '0 auto 1.2rem',
          background: `linear-gradient(135deg, ${color}, #6366f1)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '2.5rem', fontWeight: 800, color: '#fff',
          boxShadow: `0 20px 40px ${color}44`,
          animation: 'float3d 4s ease-in-out infinite',
        }}>
          {user?.name?.charAt(0)}
        </div>

        <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 800, fontSize: '1.6rem', marginBottom: '0.3rem' }}>{user?.name}</h2>
        <span className="grade-pill" style={{ color, background: color+'22', fontSize: '0.85rem', marginBottom: '0.5rem', display: 'inline-flex' }}>
          {user?.role}
        </span>
        <p style={{ color: 'var(--text2)', fontSize: '0.9rem', marginTop: '0.5rem' }}>{user?.department}</p>
      </div>

      <div className="glass-card" style={{ marginTop: '1rem' }}>
        <h3 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text2)', marginBottom: '1.2rem' }}>Account Details</h3>
        {[
          { icon: '✉️', label: 'Email', val: user?.email },
          { icon: '🏛️', label: 'Department', val: user?.department },
          { icon: '🎭', label: 'Role', val: user?.role, colored: true },
        ].map(({ icon, label, val, colored }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 0', borderBottom: '1px solid var(--border)' }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--surface2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0 }}>{icon}</div>
            <div>
              <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text2)', fontWeight: 600 }}>{label}</div>
              <div style={{ fontWeight: 600, marginTop: '0.1rem', color: colored ? color : 'var(--text)' }}>{val}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;
