import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
    } catch {
      setError('Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = (email) => {
    setEmail(email);
    setPassword('Admin@123');
  };

  return (
    <div className="auth-wrapper">
      <div className="animated-bg" />
      {/* Orbs */}
      <div className="auth-orb" style={{ width: 400, height: 400, background: 'radial-gradient(circle, #6366f1, transparent)', top: -100, left: -100 }} />
      <div className="auth-orb" style={{ width: 300, height: 300, background: 'radial-gradient(circle, #a78bfa, transparent)', bottom: -80, right: -60 }} />
      <div className="auth-orb" style={{ width: 200, height: 200, background: 'radial-gradient(circle, #22d3ee, transparent)', bottom: 100, left: 100 }} />

      <div className="auth-card">
        <div className="text-center mb-4">
          <div className="auth-logo-wrap">🎓</div>
          <h2 className="mt-3 mb-1" style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 800 }}>FAPD</h2>
          <p className="subtitle" style={{ fontSize: '0.85rem' }}>Faculty Academic Performance Dashboard</p>
        </div>

        {error && (
          <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 12, padding: '0.8rem 1rem', marginBottom: '1rem', color: '#f87171', fontSize: '0.85rem' }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="fapd-label">Email Address</label>
            <input className="form-input" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="name@fapd.edu" />
          </div>
          <div className="form-group">
            <label className="fapd-label">Password</label>
            <input className="form-input" type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" />
          </div>
          <button type="submit" className="btn-auth" disabled={loading} style={{ marginTop: '0.5rem' }}>
            {loading ? '✨ Signing in...' : '🚀 Sign In to Dashboard'}
          </button>
        </form>

        <div className="demo-creds mt-4">
          <p style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text2)', marginBottom: '0.5rem', fontWeight: 700 }}>⚡ Quick Login</p>
          <table>
            <tbody>
              {[
                ['ADMIN', 'admin@fapd.edu'],
                ['HOD', 'hod@fapd.edu'],
                ['FACULTY', 'faculty1@fapd.edu'],
              ].map(([role, e]) => (
                <tr key={role} onClick={() => quickLogin(e)} style={{ cursor: 'pointer' }}>
                  <td>{role}</td>
                  <td>{e}</td>
                  <td style={{ color: 'var(--accent)', textAlign: 'right' }}>→</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Login;
