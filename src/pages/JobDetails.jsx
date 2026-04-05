import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApplications } from '../hooks/useApplications';
import ReactMarkdown from 'react-markdown';
import { formatDate, formatCurrency } from '../utils/helpers';
import './JobDetails.css';

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { applications, loading } = useApplications();
  
  if (loading) {
    return (
      <div className="page-container job-details-page">
        <div className="loading-state">Loading application details...</div>
      </div>
    );
  }

  const application = applications.find(app => app.id === id);

  if (!application) {
    return (
      <div className="page-container job-details-page">
        <div className="not-found-state">
          <h2>Application Not Found</h2>
          <p>This job application may have been deleted or the link is incorrect.</p>
          <button className="btn btn-primary" style={{ marginTop: '16px' }} onClick={() => navigate('/applications')}>Back to Applications</button>
        </div>
      </div>
    );
  }

  const { company, role, location, salary, currency, status, platform, appliedDate, interviewDate, notes, jobDescription, resumeUrl } = application;
  const statusClass = `badge-${status?.toLowerCase()?.replace(' ', '-') || 'applied'}`;

  return (
    <div className="page-container job-details-page">
      {/* Header Navigation */}
      <div className="details-nav">
        <button className="btn btn-secondary back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <Link to={`/applications/${id}`} className="btn btn-primary edit-action-btn">
          ✏️ Edit Application
        </Link>
      </div>

      {/* Hero Header */}
      <div className="card details-header-card">
        <div className="header-info">
          <h1 className="details-role">{role}</h1>
          <h3 className="details-company">at {company}</h3>
          
          <div className="tags-row details-tags">
            <span className={`badge ${statusClass}`}>{status}</span>
            <span className="pill-tag">📍 {location}</span>
            <span className="pill-tag">{platform}</span>
          </div>
        </div>
        
        {resumeUrl && (
          <div className="header-actions">
            <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              📄 View Attached Resume
            </a>
          </div>
        )}
      </div>

      <div className="details-grid-layout">
        {/* Main Content Area (JD) */}
        <div className="main-col">
          <div className="card description-card">
            <h2 className="card-title">Job Description</h2>
            <hr className="divider" />
            
            {jobDescription ? (
              <div className="markdown-content">
                <ReactMarkdown>{jobDescription}</ReactMarkdown>
              </div>
            ) : (
              <div className="empty-state">
                <p>No job description was provided for this application.</p>
                <Link to={`/applications/${id}`} className="inline-link" style={{ marginTop: '10px', display: 'inline-block' }}>Add one now</Link>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Info Area */}
        <div className="side-col">
          <div className="card quick-info-card">
            <h2 className="card-title">Event Timeline</h2>
            <hr className="divider" />
            
            <div className="info-list">
              <div className="info-item">
                <span className="info-label">Applied On</span>
                <span className="info-val">{formatDate(appliedDate)}</span>
              </div>
              
              {interviewDate && status === 'Interviewing' && (
                <div className="info-item highlight-item">
                  <span className="info-label" style={{color: 'inherit'}}>Interview Date</span>
                  <span className="info-val">{formatDate(interviewDate)}</span>
                </div>
              )}
            </div>
            
            <h2 className="card-title mt-4">Compensation</h2>
            <hr className="divider" />
            <div className="info-list">
              <div className="info-item">
                <span className="info-label">Expected Salary</span>
                <span className="info-val">{salary ? formatCurrency(salary, currency) : 'Not Disclosed'}</span>
              </div>
            </div>
          </div>

          {notes && (
            <div className="card notes-card mt-3">
              <h2 className="card-title">Personal Notes</h2>
              <hr className="divider" />
              <p className="notes-text">{notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
