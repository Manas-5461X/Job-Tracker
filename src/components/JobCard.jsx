import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiEdit2, FiTrash2, FiStar, FiFile, FiCalendar, FiArrowRight } from 'react-icons/fi';
import { useApplications } from '../hooks/useApplications';
import { formatDate, formatCurrency } from '../utils/helpers';
import ConfirmModal from './ConfirmModal';
import './JobCard.css';

const DOMAIN_MAP = {
  Google: "google.com", Stripe: "stripe.com", Figma: "figma.com",
  Notion: "notion.so", Vercel: "vercel.com", Shopify: "shopify.com",
  Atlassian: "atlassian.com", GitHub: "github.com", Meta: "meta.com",
  Netflix: "netflix.com", Amazon: "amazon.com", Microsoft: "microsoft.com",
  Apple: "apple.com", Twitter: "twitter.com", Airbnb: "airbnb.com",
  "Tata Consultancy Services": "tcs.com", "Tech Mahindra": "techmahindra.com",
  "HCLTech": "hcltech.com", "Infosys": "infosys.com", "Cognizant": "cognizant.com",
  "Wipro": "wipro.com", "Accenture": "accenture.com"
};

const CompanyLogo = ({ company }) => {
  const [imgStage, setImgStage] = useState('clearbit'); // 'clearbit', 'google', 'initials'
  const safeCompany = company || "Unknown";
  const domain = DOMAIN_MAP[safeCompany] || `${safeCompany.toLowerCase().replace(/[^a-z0-9]/g, "")}.com`;
  const initials = safeCompany.slice(0, 2).toUpperCase();
  const colors = ["var(--accent-color)", "var(--color-blue)", "var(--color-amber)", "var(--color-purple)", "var(--color-orange)"];
  const color  = colors[safeCompany.charCodeAt(0) % colors.length];

  if (imgStage === 'initials') {
    return (
      <div className="logo-initials" style={{ backgroundColor: color + "22", color, borderColor: color + "44" }}>
        {initials}
      </div>
    );
  }

  const src = imgStage === 'clearbit' 
    ? `https://logo.clearbit.com/${domain}`
    : `https://www.google.com/s2/favicons?sz=128&domain_url=${domain}`;

  return (
    <img src={src} alt={company}
      onError={() => setImgStage(prev => prev === 'clearbit' ? 'google' : 'initials')} 
      className="company-logo" 
    />
  );
};

const JobCard = ({ application }) => {
  const { deleteApplication, toggleBookmark } = useApplications();
  const { id, company, role, location, salary, status, appliedDate, interviewDate, notes, bookmarked, platform, resumeUrl, currency } = application;
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleDelete = () => setShowDeleteModal(true);
  const confirmDelete = () => deleteApplication(id);

  const statusClass = `badge-${status?.toLowerCase()?.replace(' ', '-') || 'applied'}`;

  return (
    <div className={`job-card border-top-${status?.toLowerCase() || 'applied'}`}>
      {/* Header */}
      <div className="job-card-header">
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <CompanyLogo company={company} />
          <div className="company-info-text">
            <div className="job-company">{company || 'Unknown Company'}</div>
            <div className="job-role">{role || 'Unknown Role'}</div>
          </div>
        </div>
        
        <div className="card-top-actions">
          <Link to={`/applications/${id}`} className="icon-btn" title="Edit"><FiEdit2 size={14} /></Link>
          <button onClick={handleDelete} className="icon-btn danger-hover" title="Delete"><FiTrash2 size={14} /></button>
          <button onClick={() => toggleBookmark(id)} className={`icon-btn bookmark-btn ${bookmarked ? 'active' : ''}`} title="Bookmark">
            <FiStar size={16} />
          </button>
        </div>
      </div>

      {/* Status + Tags */}
      <div className="tags-row">
        <span className={`badge ${statusClass}`}>
           {status === 'Applied' && "📤"}
           {status === 'Interviewing' && "🎯"}
           {status === 'Offer' && "🎉"}
           {status === 'Rejected' && "❌"}
           {" "}{status}
        </span>
        <span className="pill-tag">📍 {location}</span>
        <span className="pill-tag">{platform}</span>
      </div>

      {/* Details Box */}
      <div className="details-grid">
        <div className="detail-box">
          <div className="detail-label">APPLIED</div>
          <div className="detail-value text-normal">{appliedDate ? formatDate(appliedDate) : "—"}</div>
        </div>
        <div className="detail-box">
          <div className="detail-label">SALARY</div>
          <div className="detail-value text-normal">
            {salary ? formatCurrency(salary, currency || 'USD') : "—"}
          </div>
        </div>
      </div>

      {interviewDate && status === 'Interviewing' && (
        <div className="interview-alert">
          <FiCalendar size={13} style={{ marginRight: 6 }} /> Interview: {formatDate(interviewDate)}
        </div>
      )}

      {/* Notes */}
      {notes && (
        <p className="card-notes">{notes}</p>
      )}

      {/* Footer Actions */}
      <div className="card-actions-footer" style={{ gap: '10px' }}>
        {resumeUrl && (
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" title="View Resume" style={{ flex: 1, textAlign: 'center', justifyContent: 'center' }}>
            <FiFile size={13} style={{ marginRight: 5 }} /> Resume
          </a>
        )}
        <Link to={`/applications/${id}/details`} className="btn btn-primary" title="View Details" style={{ flex: resumeUrl ? 1 : 'none', width: resumeUrl ? 'auto' : '100%', textAlign: 'center', justifyContent: 'center', gap: 6 }}>
          View Details <FiArrowRight size={13} />
        </Link>
      </div>
      <ConfirmModal
        isOpen={showDeleteModal}
        danger
        title="Delete Application?"
        message={`Are you sure you want to delete your application to ${company} for the ${role} role? This cannot be undone.`}
        confirmLabel="Yes, Delete It"
        cancelLabel="Keep It"
        onConfirm={confirmDelete}
        onCancel={() => setShowDeleteModal(false)}
      />
    </div>
  );
};

export default JobCard;
