import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockApi } from '../api/mockApi';

const GRADE = (s) => {
  if (s >= 90) return { label: 'Outstanding', color: '#10b981', bg: 'rgba(16,185,129,0.15)' };
  if (s >= 80) return { label: 'Excellent',   color: '#6366f1', bg: 'rgba(99,102,241,0.15)' };
  if (s >= 70) return { label: 'Good',         color: '#f59e0b', bg: 'rgba(245,158,11,0.15)' };
  if (s >= 60) return { label: 'Average',      color: '#f97316', bg: 'rgba(249,115,22,0.15)' };
  return              { label: 'Below Avg',    color: '#ef4444', bg: 'rgba(239,68,68,0.15)' };
};

const Reports = () => {
  const { user } = useAuth();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterYear, setFilterYear] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    (async () => {
      const records = user.role === 'FACULTY'
        ? await mockApi.getPerformance(user.id)
        : await mockApi.getAllPerformance();
      setData(records);
      setLoading(false);
    })();
  }, [user]);

  const exportCSV = () => {
    const headers = ['ID','Faculty','Year','Teaching','Research','Pub Score','Other','Total','Grade','Remarks'];
    const rows = filtered.map(r => [r.id, r.faculty_name||user.name, r.academic_year, r.teaching_score, r.research_score, r.publications_score, r.other_score, r.total_score, GRADE(r.total_score).label, `"${r.remarks||''}"`]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = 'fapd_report.csv';
    a.click();
  };

  const years = ['All', ...new Set(data.map(d => d.academic_year))];
  const filtered = data
    .filter(d => filterYear === 'All' || d.academic_year === filterYear)
    .filter(d => !search || (d.faculty_name||'').toLowerCase().includes(search.toLowerCase()) || d.academic_year.includes(search));

  if (loading) return <div style={{ color: 'var(--text2)', padding: '2rem' }}>Loading reports...</div>;

  return (
    <div className="page-enter">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 className="section-title" style={{ margin: 0 }}>Performance Reports</h2>
        <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
          {user.role !== 'FACULTY' && (
            <input className="fapd-input" placeholder="🔍 Search faculty..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: 180, padding: '0.55rem 0.9rem' }} />
          )}
          <select className="fapd-select" value={filterYear} onChange={e => setFilterYear(e.target.value)} style={{ width: 140, padding: '0.55rem 0.9rem' }}>
            {years.map(y => <option key={y}>{y}</option>)}
          </select>
          <button className="btn-outline-grad" onClick={exportCSV}>📄 CSV</button>
          <button className="btn-outline-grad" onClick={() => window.print()}>🖨️ Print</button>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto', padding: '1.5rem' }}>
          <table className="fapd-table">
            <thead>
              <tr>
                <th>Year</th>
                {user.role !== 'FACULTY' && <th>Faculty</th>}
                <th>Teaching</th>
                <th>Research</th>
                <th>Pubs</th>
                <th>Other</th>
                <th>Total</th>
                <th>Grade</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(row => {
                const g = GRADE(row.total_score);
                return (
                  <tr key={row.id}>
                    <td style={{ fontWeight: 600 }}>{row.academic_year}</td>
                    {user.role !== 'FACULTY' && <td style={{ fontWeight: 600 }}>{row.faculty_name}</td>}
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <span>{row.teaching_score}/40</span>
                        <div style={{ height: 3, background: 'var(--border)', borderRadius: 999, width: 60 }}>
                          <div style={{ width: `${(row.teaching_score/40)*100}%`, height: '100%', background: '#6366f1', borderRadius: 999 }} />
                        </div>
                      </div>
                    </td>
                    <td>{row.research_score}/30</td>
                    <td>{row.publications_score}/20</td>
                    <td>{row.other_score}/10</td>
                    <td style={{ fontWeight: 800, fontSize: '1rem', color: g.color }}>{row.total_score}</td>
                    <td>
                      <span className="grade-pill" style={{ color: g.color, background: g.bg }}>
                        {g.label}
                      </span>
                    </td>
                    <td style={{ color: 'var(--text2)', fontSize: '0.82rem', maxWidth: 180 }}>{row.remarks || '—'}</td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="9" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text2)' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📭</div>
                    No records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <style>{`@media print { .sidebar,.topbar,.btn-primary-grad,.btn-outline-grad,.icon-btn,.logout-btn{display:none!important} .app-container{height:auto;overflow:visible} .main-content{overflow:visible} .content-area{padding:0;background:white} .glass-card{box-shadow:none;border:1px solid #ccc;background:white} body{background:white;color:black}}`}</style>
      </div>
    </div>
  );
};

export default Reports;
