import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockApi } from '../api/mockApi';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  Title, Tooltip, Legend, ArcElement, PointElement, LineElement, Filler
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement, Filler);

const GRADE = (s) => {
  if (s >= 90) return { label: '🏆 Outstanding', color: '#10b981' };
  if (s >= 80) return { label: '⭐ Excellent',   color: '#6366f1' };
  if (s >= 70) return { label: '✅ Good',         color: '#f59e0b' };
  if (s >= 60) return { label: '📊 Average',      color: '#f97316' };
  return              { label: '⚠️ Below Avg',    color: '#ef4444' };
};

const CHART_OPTS = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b', font: { size: 11 } } },
    y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b', font: { size: 11 } }, max: 100 }
  }
};

const KPI_CARDS = [
  { key: 'records',  icon: '📝', label: 'Total Records', c1: '#6366f1', c2: '#a78bfa' },
  { key: 'avg',      icon: '📈', label: 'Avg Score',     c1: '#22d3ee', c2: '#6366f1' },
  { key: 'top',      icon: '🏆', label: 'Top Score',     c1: '#10b981', c2: '#22d3ee' },
  { key: 'grade',    icon: '🎯', label: 'Overall Grade', c1: '#f472b6', c2: '#a78bfa' },
];

const Dashboard = () => {
  const { user } = useAuth();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const records = user.role === 'FACULTY'
        ? await mockApi.getPerformance(user.id)
        : await mockApi.getAllPerformance();
      setData(records);
      setLoading(false);
    })();
  }, [user]);

  if (loading) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', gap: '1rem' }}>
      <div style={{ width: 60, height: 60, borderRadius: '50%', border: '3px solid var(--border)', borderTopColor: 'var(--primary)', animation: 'spin 0.8s linear infinite' }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <p style={{ color: 'var(--text2)', fontSize: '0.9rem' }}>Loading your dashboard...</p>
    </div>
  );

  const avg  = data.length ? (data.reduce((a, c) => a + c.total_score, 0) / data.length).toFixed(1) : 0;
  const top  = data.length ? Math.max(...data.map(d => d.total_score)) : 0;
  const grade = GRADE(avg);

  const gradeDist = data.reduce((acc, r) => {
    const g = GRADE(r.total_score).label.split(' ').slice(1).join(' ');
    acc[g] = (acc[g] || 0) + 1;
    return acc;
  }, {});

  const barData = {
    labels: data.map(d => user.role === 'FACULTY' ? d.academic_year : (d.faculty_name || '').split(' ')[0]),
    datasets: [{
      label: 'Total Score',
      data: data.map(d => d.total_score),
      backgroundColor: data.map(d => {
        const g = GRADE(d.total_score);
        return g.color + '99';
      }),
      borderColor: data.map(d => GRADE(d.total_score).color),
      borderWidth: 2, borderRadius: 10,
    }]
  };

  const donutData = {
    labels: Object.keys(gradeDist),
    datasets: [{
      data: Object.values(gradeDist),
      backgroundColor: ['#10b981','#6366f1','#f59e0b','#f97316','#ef4444'],
      borderWidth: 0, hoverOffset: 8,
    }]
  };

  const lineData = {
    labels: data.map(d => d.academic_year || '—'),
    datasets: [
      { label: 'Teaching', data: data.map(d => d.teaching_score), borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.08)', fill: true, tension: 0.4, pointRadius: 5, pointHoverRadius: 8 },
      { label: 'Research',  data: data.map(d => d.research_score),  borderColor: '#22d3ee', backgroundColor: 'rgba(34,211,238,0.08)', fill: true, tension: 0.4, pointRadius: 5 },
    ]
  };

  const kpiVals = { records: data.length, avg: `${avg}%`, top: `${top}/100`, grade: grade.label };

  return (
    <div className="page-enter">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 className="section-title" style={{ margin: 0 }}>Performance Overview</h2>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '0.4rem 1rem', fontSize: '0.8rem', color: 'var(--text2)' }}>
          AY 2024–2025
        </div>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid" style={{ marginBottom: '1.5rem' }}>
        {KPI_CARDS.map(({ key, icon, label, c1, c2 }) => (
          <div className="kpi-card" key={key} style={{ '--c1': c1, '--c2': c2 }}>
            <div className="kpi-card-icon">{icon}</div>
            <div className="kpi-card-val">{kpiVals[key]}</div>
            <div className="kpi-card-label">{label}</div>
            <div className="kpi-card-glow" />
          </div>
        ))}
      </div>

      {/* Score Breakdown */}
      {data.length > 0 && (
        <div className="glass-card" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text2)', marginBottom: '1rem' }}>Score Breakdown</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px,1fr))', gap: '1rem' }}>
            {[
              { label: 'Teaching', val: Math.round(data.reduce((a,c) => a+c.teaching_score,0)/data.length), max: 40, color: '#6366f1' },
              { label: 'Research', val: Math.round(data.reduce((a,c) => a+c.research_score,0)/data.length), max: 30, color: '#22d3ee' },
              { label: 'Publications', val: Math.round(data.reduce((a,c) => a+c.publications_score,0)/data.length), max: 20, color: '#10b981' },
              { label: 'Other', val: Math.round(data.reduce((a,c) => a+c.other_score,0)/data.length), max: 10, color: '#f472b6' },
            ].map(({ label, val, max, color }) => (
              <div key={label}>
                <div className="score-bar-label"><span>{label}</span><span style={{ color }}>{val}/{max}</span></div>
                <div className="score-bar">
                  <div className="score-bar-fill" style={{ width: `${(val/max)*100}%`, background: color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        <div className="glass-card">
          <h3 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text2)', marginBottom: '1rem' }}>Performance Bar</h3>
          <div style={{ height: 250 }}>
            <Bar data={barData} options={{ ...CHART_OPTS, plugins: { legend: { display: false } } }} />
          </div>
        </div>
        <div className="glass-card">
          <h3 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text2)', marginBottom: '1rem' }}>Grade Distribution</h3>
          <div style={{ height: 250, display: 'flex', justifyContent: 'center' }}>
            {data.length ? <Doughnut data={donutData} options={{ maintainAspectRatio: false, cutout: '70%', plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8', boxWidth: 12, padding: 12 } } } }} />
              : <div style={{ color: 'var(--text2)', alignSelf: 'center' }}>No data yet</div>}
          </div>
        </div>
      </div>

      <div className="glass-card">
        <h3 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text2)', marginBottom: '1rem' }}>Trend Analysis</h3>
        <div style={{ height: 220 }}>
          <Line data={lineData} options={{ ...CHART_OPTS, plugins: { legend: { display: true, labels: { color: '#94a3b8', boxWidth: 12, padding: 16 } } } }} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
