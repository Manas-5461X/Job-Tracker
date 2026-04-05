import React from 'react';
import './Filters.css';

const Filters = ({ filters, setFilters }) => {
  const handleSortChange = (e) => setFilters({ ...filters, sort: e.target.value });
  const handleLocationChange = (e) => setFilters({ ...filters, location: e.target.value });
  const handlePlatformChange = (e) => setFilters({ ...filters, platform: e.target.value });

  return (
    <div className="filters-container">
      <select className="filter-select" value={filters.sort} onChange={handleSortChange}>
        <option value="newest">Applied Date (Newest)</option>
        <option value="oldest">Applied Date (Oldest)</option>
        <option value="salaryHigh">Salary (High to Low)</option>
        <option value="salaryLow">Salary (Low to High)</option>
        <option value="companyAsc">Company (A-Z)</option>
        <option value="companyDesc">Company (Z-A)</option>
      </select>
      
      <select className="filter-select" value={filters.location} onChange={handleLocationChange}>
        <option value="all">All Locations</option>
        <option value="Remote">Remote</option>
        <option value="New York, NY">New York, NY</option>
        <option value="San Francisco, CA">San Francisco, CA</option>
        <option value="London, UK">London, UK</option>
        <option value="Austin, TX">Austin, TX</option>
        <option value="Berlin, Germany">Berlin, Germany</option>
      </select>

      <select className="filter-select" value={filters.platform} onChange={handlePlatformChange}>
        <option value="all">All Platforms</option>
        <option value="LinkedIn">LinkedIn</option>
        <option value="Company Website">Company Website</option>
        <option value="AngelList">AngelList</option>
        <option value="Indeed">Indeed</option>
        <option value="Referral">Referral</option>
      </select>
    </div>
  );
};

export default Filters;
