import React from 'react';
import { useApplications } from '../hooks/useApplications';
import JobCard from '../components/JobCard';

function Bookmarks() {
  const { applications } = useApplications();
  const bookmarked = applications.filter(a => a.bookmarked);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Bookmarks</h1>
        <p>Your starred and important applications</p>
      </div>
      
      {bookmarked.length === 0 ? (
         <div style={{ textAlign: "center", padding: "48px 20px" }}>
            <div style={{ fontSize: 44, marginBottom: 12 }}>★</div>
            <p style={{ color: "var(--text-muted)", fontSize: 14 }}>No bookmarked applications. Star important ones to save them here.</p>
         </div>
      ) : (
        <div className="applications-grid">
          {bookmarked.map(app => (
            <JobCard key={app.id} application={app} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Bookmarks;
