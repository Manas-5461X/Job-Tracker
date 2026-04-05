import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiFileText, FiTarget, FiGift, FiX, FiBookmark, FiTrendingUp, FiArrowRight, FiInbox } from 'react-icons/fi';
import { useApplications } from '../hooks/useApplications';
import PipelineDonut from '../components/Charts/PipelineDonut';
import MonthlyBarChart from '../components/Charts/MonthlyBarChart';
import { formatDate } from '../utils/helpers';
import './Dashboard.css';

const STATUS_ICONS = {
  Applied: <FiFileText size={13} />,
  Interviewing: <FiTarget size={13} />,
  Offer: <FiGift size={13} />,
  Rejected: <FiX size={13} />,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

const Dashboard = () => {
  const { applications, loading } = useApplications();
  const navigate = useNavigate();
  const [tip, setTip] = useState('');

  useEffect(() => {
    const tips = [
      "Tip: Follow up after 5–7 days if you haven't heard back.",
      "Tip: Tailor your resume for each application for better results.",
      "Tip: Track your interview prep topics alongside applications.",
      "Tip: Referrals have 3–5x higher success rates than cold applications.",
    ];
    setTip(tips[Math.floor(Math.random() * tips.length)]);
  }, []);

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner"></div>
        <p>Loading your applications...</p>
      </div>
    );
  }

  const total        = applications.length;
  const interviewing = applications.filter(a => a.status === 'Interviewing').length;
  const offers       = applications.filter(a => a.status === 'Offer').length;
  const rejected     = applications.filter(a => a.status === 'Rejected').length;
  const bookmarked   = applications.filter(a => a.bookmarked).length;
  const responseRate = total ? Math.round(((interviewing + offers) / total) * 100) : 0;

  const statCards = [
    { label: 'Total Applied',  val: total,             color: 'var(--color-blue)',   Icon: FiFileText   },
    { label: 'Interviewing',   val: interviewing,       color: 'var(--color-amber)',  Icon: FiTarget     },
    { label: 'Offers',         val: offers,             color: 'var(--accent-color)', Icon: FiGift       },
    { label: 'Rejected',       val: rejected,           color: 'var(--color-red)',    Icon: FiX          },
    { label: 'Bookmarked',     val: bookmarked,         color: 'var(--color-purple)', Icon: FiBookmark   },
    { label: 'Response Rate',  val: `${responseRate}%`, color: 'var(--color-orange)', Icon: FiTrendingUp },
  ];

  const pieData = ['Applied', 'Interviewing', 'Offer', 'Rejected'].map(status => ({
    name: status,
    value: applications.filter(a => a.status === status).length,
  }));

  const recent = [...applications]
    .sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate))
    .slice(0, 5);

  return (
    <div className="page-container">
      <motion.div className="page-header" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        <h1>Dashboard</h1>
        <p>Your job search at a glance</p>
      </motion.div>

      {tip && (
        <motion.div className="tip-banner" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
          <FiTrendingUp size={14} style={{ marginRight: 6 }} />{tip}
        </motion.div>
      )}

      <motion.div className="dashboard-stats-grid" variants={containerVariants} initial="hidden" animate="visible">
        {statCards.map(s => (
          <motion.div key={s.label} className="card stat-card" style={{ borderTop: `2px solid ${s.color}` }} variants={cardVariants} whileHover={{ y: -3 }}>
            <s.Icon size={22} style={{ color: s.color, flexShrink: 0 }} />
            <div>
              <div className="stat-card-val" style={{ color: s.color }}>{s.val}</div>
              <div className="stat-card-label">{s.label}</div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div className="dashboard-charts-row" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
        <div className="card">
          <h3 className="section-title">Application Pipeline</h3>
          <PipelineDonut data={pieData} />
        </div>
        <div className="card">
          <MonthlyBarChart applications={applications} />
        </div>
      </motion.div>

      <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <div className="recent-header">
          <h3 className="section-title no-mb">Recent Applications</h3>
          <button className="btn btn-sm btn-ghost" onClick={() => navigate('/applications')}>
            View All <FiArrowRight size={13} style={{ marginLeft: 4 }} />
          </button>
        </div>

        {recent.length === 0 ? (
          <div className="empty-state">
            <FiInbox size={36} style={{ color: 'var(--text-muted)', marginBottom: 8 }} />
            <p>No applications yet. Add your first one!</p>
          </div>
        ) : (
          <div className="recent-list">
            {recent.map(a => (
              <div key={a.id} className="recent-item">
                <div className="recent-initials" style={{ background: 'var(--bg-surface3)' }}>
                  {a.company.slice(0, 2).toUpperCase()}
                </div>
                <div className="recent-info">
                  <div className="recent-company">{a.company}</div>
                  <div className="recent-role">{a.role}</div>
                </div>
                <div className="recent-meta">
                  <span className="recent-date">{formatDate(a.appliedDate)}</span>
                  <span className={`badge badge-${a.status?.toLowerCase()?.replace(' ', '-')}`}>
                    {STATUS_ICONS[a.status]} {a.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Dashboard;
