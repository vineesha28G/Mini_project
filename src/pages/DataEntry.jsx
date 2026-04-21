import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockApi } from '../api/mockApi';
import { useNavigate } from 'react-router-dom';

const MAX = { teaching_score: 40, research_score: 30, publications_score: 20, other_score: 10 };
const GRADE = (s) => {
  if (s >= 90) return { label: 'Outstanding', color: '#10b981' };
  if (s >= 80) return { label: 'Excellent', color: '#6366f1' };
  if (s >= 70) return { label: 'Good', color: '#f59e0b' };
  if (s >= 60) return { label: 'Average', color: '#f97316' };
  return { label: 'Below Average', color: '#ef4444' };
};

const DataEntry = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    academic_year: '2024-2025',
    teaching_score: 0,
    research_score: 0,
    publications: 0,
    publications_score: 0,
    other_score: 0,
    remarks: ''
  });

  const total = +form.teaching_score + +form.research_score + +form.publications_score + +form.other_score;
  const grade = GRADE(total);
  const pct = Math.min(total, 100);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (total > 100) return alert('Total score cannot exceed 100');
    setSaving(true);
    await mockApi.savePerformance({
      faculty_id: user.id,
      ...form,
      teaching_score: +form.teaching_score,
      research_score: +form.research_score,
      publications: +form.publications,
      publications_score: +form.publications_score,
      other_score: +form.other_score,
      total_score: total
    });
    setSaving(false);
    navigate('/dashboard');
  };

  // Arc meter
  const r = 70, circ = 2 * Math.PI * r;
  const dash = ((100 - pct) / 100) * circ;

  return (
    <div className="page-enter" style={{ maxWidth: 780, margin: '0 auto' }}>
      <h2 className="section-title">Submit Performance Data</h2>

      {/* Live KPI Meter */}
      <div className="glass-card" style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
        <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text2)', marginBottom: '1rem' }}>Live KPI Score</p>
        <svg width="180" height="180" viewBox="0 0 180 180" style={{ display: 'block', margin: '0 auto' }}>
          <circle cx="90" cy="90" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="14" />
          <circle cx="90" cy="90" r={r} fill="none"
            stroke={grade.color} strokeWidth="14" strokeLinecap="round"
            strokeDasharray={`${circ}`}
            strokeDashoffset={dash}
            style={{ transform: 'rotate(-90deg)', transformOrigin: '90px 90px', transition: 'stroke-dashoffset 0.7s ease, stroke 0.5s ease' }}
          />
          <text x="90" y="86" textAnchor="middle" fontSize="28" fontWeight="800" fontFamily="'Space Grotesk',sans-serif" fill={grade.color}>{total}</text>
          <text x="90" y="106" textAnchor="middle" fontSize="11" fill="#64748b">/100</text>
        </svg>
        <div style={{ marginTop: '0.5rem', color: grade.color, fontWeight: 700, fontSize: '1rem' }}>{grade.label}</div>

        {/* Mini bars */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '1.2rem', textAlign: 'left' }}>
          {[
            { key: 'teaching_score', label: 'Teaching', max: 40, color: '#6366f1' },
            { key: 'research_score', label: 'Research', max: 30, color: '#22d3ee' },
            { key: 'publications_score', label: 'Publications', max: 20, color: '#10b981' },
            { key: 'other_score', label: 'Other', max: 10, color: '#f472b6' },
          ].map(({ key, label, max, color }) => (
            <div key={key}>
              <div className="score-bar-label"><span>{label}</span><span style={{ color }}>{form[key]}/{max}</span></div>
              <div className="score-bar">
                <div className="score-bar-fill" style={{ width: `${Math.min((form[key]/max)*100, 100)}%`, background: color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card">
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.2rem' }}>
            <label className="fapd-label">Academic Year</label>
            <select className="fapd-select" name="academic_year" value={form.academic_year} onChange={handleChange}>
              {['2024-2025','2023-2024','2022-2023','2021-2022'].map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.2rem' }}>
            <div>
              <label className="fapd-label">Teaching Score <span style={{ color: '#6366f1' }}>(max 40)</span></label>
              <input type="number" className="fapd-input" name="teaching_score" min="0" max="40" value={form.teaching_score} onChange={handleChange} required />
            </div>
            <div>
              <label className="fapd-label">Research Score <span style={{ color: '#22d3ee' }}>(max 30)</span></label>
              <input type="number" className="fapd-input" name="research_score" min="0" max="30" value={form.research_score} onChange={handleChange} required />
            </div>
            <div>
              <label className="fapd-label">Publications Count</label>
              <input type="number" className="fapd-input" name="publications" min="0" value={form.publications} onChange={handleChange} required />
            </div>
            <div>
              <label className="fapd-label">Publications Score <span style={{ color: '#10b981' }}>(max 20)</span></label>
              <input type="number" className="fapd-input" name="publications_score" min="0" max="20" value={form.publications_score} onChange={handleChange} required />
            </div>
          </div>

          <div style={{ marginBottom: '1.2rem' }}>
            <label className="fapd-label">Other Activities Score <span style={{ color: '#f472b6' }}>(max 10)</span></label>
            <input type="number" className="fapd-input" name="other_score" min="0" max="10" value={form.other_score} onChange={handleChange} required />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label className="fapd-label">Remarks</label>
            <textarea className="fapd-textarea" name="remarks" rows="3" value={form.remarks} onChange={handleChange} placeholder="Optional notes..." />
          </div>

          <button type="submit" className="btn-primary-grad" style={{ width: '100%', padding: '1rem', fontSize: '1rem' }} disabled={saving}>
            {saving ? '✨ Saving...' : '🚀 Submit Performance Data'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default DataEntry;
