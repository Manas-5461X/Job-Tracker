import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiGrid, FiList, FiBarChart2, FiPlusCircle, FiBookmark,
  FiSun, FiMoon, FiRefreshCw, FiGift, FiTarget
} from 'react-icons/fi';
import { useApplications } from '../hooks/useApplications';
import ConfirmModal from './ConfirmModal';
import './Sidebar.css';

const NAV = [
  { id: 'dashboard',    path: '/dashboard',         Icon: FiGrid,       label: 'Dashboard'       },
  { id: 'applications', path: '/applications',       Icon: FiList,       label: 'Applications'    },
  { id: 'analytics',   path: '/analytics',          Icon: FiBarChart2,  label: 'Analytics'       },
  { id: 'add',         path: '/applications/new',   Icon: FiPlusCircle, label: 'Add Application' },
  { id: 'bookmarks',   path: '/bookmarks',          Icon: FiBookmark,   label: 'Bookmarks'       },
];

const Sidebar = () => {
  const { applications, theme, toggleTheme } = useApplications();

  const bookmarkCount  = applications.filter(a => a.bookmarked).length;
  const offerCount     = applications.filter(a => a.status === 'Offer').length;
  const interviewCount = applications.filter(a => a.status === 'Interviewing').length;

  return (
    <aside className="sidebar">
      {/* Brand */}
      <div className="sidebar-brand">
        <div className="brand-title"><span className="accent">Job</span>Tracker</div>
        <div className="brand-sub">Smart Application Manager</div>
      </div>

      {/* Alerts */}
      {offerCount > 0 && (
        <motion.div className="sidebar-alert alert-offer" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
          <FiGift size={13} style={{ marginRight: 5 }} />
          {offerCount} Offer{offerCount > 1 ? 's' : ''} Received!
        </motion.div>
      )}
      {interviewCount > 0 && (
        <motion.div className="sidebar-alert alert-interview" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
          <FiTarget size={13} style={{ marginRight: 5 }} />
          {interviewCount} Interview{interviewCount > 1 ? 's' : ''} Scheduled
        </motion.div>
      )}

      {/* Nav */}
      <nav className="sidebar-nav">
        {NAV.map(n => (
          <NavLink key={n.id} to={n.path} className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}>
            <span className="nav-label-wrapper">
              <n.Icon size={16} className="nav-icon" />
              {n.label}
            </span>
            {n.id === 'bookmarks' && bookmarkCount > 0 && (
              <span className="bookmark-pill">{bookmarkCount}</span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="toggle-row">
          <button onClick={toggleTheme} className="toggle-btn" title="Toggle Theme" style={{ width: '100%' }}>
            {theme === 'dark'
              ? <><FiSun size={13} style={{ marginRight: 4 }} />Theme</>
              : <><FiMoon size={13} style={{ marginRight: 4 }} />Theme</>
            }
          </button>
        </div>

        <div className="footer-title">Quick Stats</div>
        <div className="quick-stats-grid">
          <div className="stat-box">
            <div className="stat-val text-blue">{applications.length}</div>
            <div className="stat-label">Total</div>
          </div>
          <div className="stat-box">
            <div className="stat-val text-accent">{applications.filter(a => a.status !== 'Rejected').length}</div>
            <div className="stat-label">Active</div>
          </div>
        </div>
      </div>

    </aside>
  );
};

export default Sidebar;
