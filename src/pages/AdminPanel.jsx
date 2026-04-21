import React, { useEffect, useState } from 'react';
import { mockApi } from '../api/mockApi';

const ROLE_COLOR = { ADMIN: '#ef4444', HOD: '#f59e0b', FACULTY: '#10b981' };

const AdminPanel = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);

  const fetch = async () => { setLoading(true); setUsers(await mockApi.getAllUsers()); setLoading(false); };
  useEffect(() => { fetch(); }, []);

  const openModal = (u = { email:'', password:'', role:'FACULTY', name:'', department:'' }) => setModal({...u});

  const handleSave = async (e) => {
    e.preventDefault();
    await mockApi.saveUser(modal);
    setModal(null); fetch();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this user?')) { await mockApi.deleteUser(id); fetch(); }
  };

  const stats = {
    total: users.length,
    admins: users.filter(u => u.role === 'ADMIN').length,
    hods: users.filter(u => u.role === 'HOD').length,
    faculty: users.filter(u => u.role === 'FACULTY').length,
  };

  if (loading) return <div style={{ color: 'var(--text2)', padding: '2rem' }}>Loading...</div>;

  return (
    <div className="page-enter">
      <h2 className="section-title">User Management</h2>

      {/* Stats Row */}
      <div className="kpi-grid" style={{ marginBottom: '1.5rem' }}>
        {[
          { icon: '👥', label: 'Total Users', val: stats.total, c1: '#6366f1', c2: '#a78bfa' },
          { icon: '🔑', label: 'Admins', val: stats.admins, c1: '#ef4444', c2: '#f97316' },
          { icon: '🎓', label: 'HODs', val: stats.hods, c1: '#f59e0b', c2: '#f97316' },
          { icon: '👨‍🏫', label: 'Faculty', val: stats.faculty, c1: '#10b981', c2: '#22d3ee' },
        ].map(({ icon, label, val, c1, c2 }) => (
          <div className="kpi-card" key={label} style={{ '--c1': c1, '--c2': c2 }}>
            <div className="kpi-card-icon">{icon}</div>
            <div className="kpi-card-val">{val}</div>
            <div className="kpi-card-label">{label}</div>
            <div className="kpi-card-glow" />
          </div>
        ))}
      </div>

      <div className="glass-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
          <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>All Users</h3>
          <button className="btn-primary-grad" onClick={() => openModal()}>+ Add User</button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="fapd-table">
            <thead>
              <tr>
                <th>#</th><th>Name</th><th>Email</th><th>Role</th><th>Department</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, i) => (
                <tr key={u.id}>
                  <td style={{ color: 'var(--text2)', fontWeight: 600 }}>{String(i+1).padStart(2,'0')}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <div style={{ width: 34, height: 34, borderRadius: 10, background: `linear-gradient(135deg, ${ROLE_COLOR[u.role]}, #6366f1)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '0.85rem', flexShrink: 0 }}>{u.name?.charAt(0)}</div>
                      <span style={{ fontWeight: 600 }}>{u.name}</span>
                    </div>
                  </td>
                  <td style={{ color: 'var(--text2)', fontSize: '0.85rem' }}>{u.email}</td>
                  <td>
                    <span className="grade-pill" style={{ color: ROLE_COLOR[u.role], background: ROLE_COLOR[u.role]+'22' }}>{u.role}</span>
                  </td>
                  <td style={{ color: 'var(--text2)', fontSize: '0.85rem' }}>{u.department}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn-outline-grad" style={{ padding: '0.4rem 0.9rem', fontSize: '0.8rem' }} onClick={() => openModal(u)}>Edit</button>
                      <button className="btn-danger-grad" onClick={() => handleDelete(u.id)} disabled={u.role === 'ADMIN'}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={e => { if(e.target === e.currentTarget) setModal(null); }}>
          <div className="modal-box">
            <h3 className="modal-title">{modal.id ? '✏️ Edit User' : '➕ Add New User'}</h3>
            <form onSubmit={handleSave}>
              {[
                { label: 'Full Name', field: 'name', type: 'text', placeholder: 'Dr. Jane Smith' },
                { label: 'Email Address', field: 'email', type: 'email', placeholder: 'jane@fapd.edu' },
                ...(!modal.id ? [{ label: 'Password', field: 'password', type: 'password', placeholder: '••••••••' }] : []),
                { label: 'Department', field: 'department', type: 'text', placeholder: 'Computer Science' },
              ].map(({ label, field, type, placeholder }) => (
                <div key={field} style={{ marginBottom: '1rem' }}>
                  <label className="fapd-label">{label}</label>
                  <input type={type} className="fapd-input" placeholder={placeholder}
                    value={modal[field]||''} onChange={e => setModal({...modal, [field]: e.target.value})} required />
                </div>
              ))}
              <div style={{ marginBottom: '1.5rem' }}>
                <label className="fapd-label">Role</label>
                <select className="fapd-select" value={modal.role} onChange={e => setModal({...modal, role: e.target.value})}>
                  {['FACULTY','HOD','ADMIN'].map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="button" className="btn-outline-grad" style={{ flex: 1 }} onClick={() => setModal(null)}>Cancel</button>
                <button type="submit" className="btn-primary-grad" style={{ flex: 1 }}>Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
