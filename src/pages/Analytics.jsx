import React from 'react';
import { motion } from 'framer-motion';
import { FiDollarSign, FiTrendingUp, FiBarChart2, FiAward } from 'react-icons/fi';
import { useApplications } from '../hooks/useApplications';
import PipelineDonut from '../components/Charts/PipelineDonut';
import './Analytics.css';

const PLATFORMS   = ["LinkedIn", "Indeed", "Company Website", "Referral", "AngelList", "Glassdoor", "Other"];
const LOCATIONS   = ["Remote", "Hybrid", "On-site"];
const STATUSES    = ["Applied", "Interviewing", "Offer", "Rejected"];

const containerVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const itemVariants = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

const Analytics = () => {
  const { applications } = useApplications();

  const withSalary = applications.filter(a => a.salary);
  const avgSalary  = withSalary.length ? Math.round(withSalary.reduce((s, a) => s + a.salary, 0) / withSalary.length) : 0;
  const maxSalary  = applications.length ? Math.max(...applications.map(a => a.salary || 0), 0) : 0;
  const interviewRate = applications.length ? Math.round((applications.filter(a => a.status === 'Interviewing' || a.status === 'Offer').length / applications.length) * 100) : 0;
  const offerRate     = applications.length ? Math.round((applications.filter(a => a.status === 'Offer').length / applications.length) * 100) : 0;

  const kpis = [
    { label: 'Avg. Salary',    val: avgSalary  ? `₹${avgSalary.toLocaleString('en-IN')}`  : '—', color: 'var(--accent-color)', Icon: FiDollarSign  },
    { label: 'Max Salary',     val: maxSalary  ? `₹${maxSalary.toLocaleString('en-IN')}`  : '—', color: 'var(--color-blue)',   Icon: FiTrendingUp  },
    { label: 'Interview Rate', val: `${interviewRate}%`,                                           color: 'var(--color-amber)', Icon: FiBarChart2   },
    { label: 'Offer Rate',     val: `${offerRate}%`,                                               color: 'var(--color-purple)',Icon: FiAward       },
  ];

  const byPlatform = PLATFORMS.map(p => ({
    label: p, value: applications.filter(a => a.platform === p).length,
  })).filter(d => d.value > 0).sort((a, b) => b.value - a.value);

  const byLocation = LOCATIONS.map((l, i) => ({
    label: l,
    value: applications.filter(a => a.location === l).length,
    color: ['var(--accent-color)', 'var(--color-blue)', 'var(--color-amber)'][i],
  }));

  const pieData = STATUSES.map(s => ({
    name: s, value: applications.filter(a => a.status === s).length,
  }));

  const barColors = ["var(--accent-color)", "var(--color-blue)", "var(--color-amber)", "var(--color-purple)", "var(--color-orange)", "var(--color-red)", "var(--text-muted)"];

  return (
    <div className="page-container">
      <motion.div className="page-header" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1>Analytics</h1>
        <p>Deep insights into your job search performance</p>
      </motion.div>

      <motion.div className="kpi-row" variants={containerVariants} initial="hidden" animate="visible">
        {kpis.map(k => (
          <motion.div key={k.label} className="card kpi-card" style={{ borderTop: `2px solid ${k.color}` }} variants={itemVariants} whileHover={{ y: -3 }}>
            <k.Icon size={20} style={{ color: k.color, marginBottom: 6 }} />
            <div className="kpi-val" style={{ color: k.color }}>{k.val}</div>
            <div className="kpi-label">{k.label}</div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div className="analytics-grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        <div className="card">
          <h3 className="section-title">Applications by Status</h3>
          <PipelineDonut data={pieData} />
        </div>

        <div className="card">
          <h3 className="section-title">Work Type Breakdown</h3>
          <div className="breakdown-list">
            {byLocation.map(l => {
              const pct = applications.length ? Math.round((l.value / applications.length) * 100) : 0;
              return (
                <div key={l.label} className="breakdown-item">
                  <div className="breakdown-header">
                    <span className="breakdown-name">{l.label}</span>
                    <span className="breakdown-meta">{l.value} ({pct}%)</span>
                  </div>
                  <div className="progress-bar-bg">
                    <motion.div
                      className="progress-bar-fill"
                      style={{ background: l.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>

      <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <h3 className="section-title">Top Platforms Used</h3>
        {byPlatform.length === 0 ? (
          <div className="empty-state"><FiBarChart2 size={36} style={{ color: 'var(--text-muted)', marginBottom: 8 }} /><p>No data yet</p></div>
        ) : (
          <div className="platform-list">
            {byPlatform.map((p, i) => {
              const pct = applications.length ? Math.round((p.value / applications.length) * 100) : 0;
              return (
                <div key={p.label} className="platform-item">
                  <div className="platform-rank">#{i + 1}</div>
                  <div className="platform-info">
                    <div className="platform-header">
                      <span className="platform-name">{p.label}</span>
                      <span className="platform-meta">{p.value} apps · {pct}%</span>
                    </div>
                    <div className="progress-bar-bg progress-sm">
                      <motion.div
                        className="progress-bar-fill"
                        style={{ background: barColors[i] }}
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.5 + i * 0.07 }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Analytics;
