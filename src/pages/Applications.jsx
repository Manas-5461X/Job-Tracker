import React, { useState } from 'react';
import { useApplications } from '../hooks/useApplications';
import JobCard from '../components/JobCard';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './Applications.css';

const TABS = ["All", "Applied", "Interviewing", "Offer", "Rejected"];
const PLATFORMS = ["LinkedIn", "Indeed", "Company Website", "Referral", "AngelList", "Glassdoor", "Other"];
const LOCATIONS = ["Remote", "Hybrid", "On-site"];
const STATUSES = ["Applied", "Interviewing", "Offer", "Rejected"];

const STATUS_ICONS = {
  Applied: "📤",
  Interviewing: "🎯",
  Offer: "🎉",
  Rejected: "❌",
};

const Applications = () => {
  const { applications } = useApplications();
  const navigate = useNavigate();

  const [tab, setTab] = useState("All");
  const [search, setSearch] = useState("");
  const [filterPlatform, setFPlat] = useState("");
  const [filterLocation, setFLoc] = useState("");
  const [sortBy, setSort] = useState("date");

  const tabCount = (t) => t === "All" ? applications.length : applications.filter(a => a.status === t).length;

  let filtered = [...applications];

  if (tab !== "All") filtered = filtered.filter(a => a.status === tab);

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(a => a.company?.toLowerCase()?.includes(q) || a.role?.toLowerCase()?.includes(q));
  }

  if (filterPlatform) filtered = filtered.filter(a => a.platform === filterPlatform);
  if (filterLocation) filtered = filtered.filter(a => a.location === filterLocation);

  filtered.sort((a, b) => {
    if (sortBy === "date") return new Date(b.appliedDate || 0) - new Date(a.appliedDate || 0);
    if (sortBy === "salary") return (b.salary || 0) - (a.salary || 0);
    if (sortBy === "company") return (a.company || '').localeCompare(b.company || '');
    return 0;
  });

  return (
    <div className="page-container">
      <div className="apps-header">
        <div className="page-header" style={{ marginBottom: 0 }}>
          <h1>Applications</h1>
          <p>Track and manage all your job applications</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/applications/new')}>+ Add Application</button>
      </div>

      <div className="tabs-row">
        {TABS.map(t => {
          const isActive = tab === t;
          let color = "var(--text-muted)";
          if (isActive) {
            color = t === "All" ? "var(--accent-color)" : `var(--status-${t.toLowerCase()}-color)`;
          }

          return (
             <button key={t} onClick={() => setTab(t)} className={`tab-btn ${isActive ? 'active' : ''}`} style={{ color, borderBottomColor: isActive ? color : 'transparent' }}>
                {t !== "All" && STATUS_ICONS[t] + " "}{t} <span className="tab-count">({tabCount(t)})</span>
             </button>
          );
        })}
      </div>

      <div className="filters-grid">
         <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search company or role..."/>
         <select value={filterPlatform} onChange={e => setFPlat(e.target.value)}>
            <option value="">All Platforms</option>
            {PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
         </select>
         <select value={filterLocation} onChange={e => setFLoc(e.target.value)}>
             <option value="">All Locations</option>
             {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
         </select>
         <select value={sortBy} onChange={e => setSort(e.target.value)}>
             <option value="date">Sort: Latest</option>
             <option value="salary">Sort: Salary</option>
             <option value="company">Sort: Company</option>
         </select>
      </div>

      <div className="results-count">
         Showing <strong>{filtered.length}</strong> application{filtered.length !== 1 ? "s" : ""}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
           <div className="empty-icon">📭</div>
           <p>No applications match your search or filters.</p>
        </div>
      ) : (
        <motion.div layout className="applications-grid">
          <AnimatePresence>
            {filtered.map(app => (
               <motion.div key={app.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.2 }}>
                 <JobCard application={app} />
               </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};

export default Applications;
