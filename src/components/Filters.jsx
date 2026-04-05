import React from 'react';

const PLATFORMS = ["LinkedIn", "Indeed", "Company Website", "Referral", "AngelList", "Glassdoor", "Other"];
const LOCATIONS = ["Remote", "Hybrid", "On-site"];

const Filters = ({ filterPlatform, setFPlat, filterLocation, setFLoc, sortBy, setSort }) => {
  return (
    <>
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
    </>
  );
};

export default Filters;
