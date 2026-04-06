import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ResponsiveContainer } from 'recharts';

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const MonthlyBarChart = ({ applications }) => {
  const currentYear = new Date().getFullYear();
  const maxDataYear = Math.max(
    currentYear,
    ...applications.map(a => new Date(a.appliedDate).getFullYear()).filter(y => !isNaN(y)) // spread years from data(spread operator), ignore invalid dates
  );

  const availableYears = [];
  for (let y = maxDataYear; y >= 2000; y--) availableYears.push(y);

  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [isOpen, setIsOpen] = useState(false);

  const monthlyData = MONTHS.map((name, i) => ({
    name,
    value: applications.filter(a => {
      const d = new Date(a.appliedDate);
      return d.getMonth() === i && d.getFullYear() === selectedYear;
    }).length,
  }));

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 className="section-title no-mb">Monthly Applications</h3>
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            style={{ padding: '4px 12px', borderRadius: '4px', background: 'var(--bg-surface2)', border: '1px solid var(--border-color)', color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            {selectedYear} <span style={{ fontSize: '10px' }}>▼</span>
          </button>
          {isOpen && (
            <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: '4px', width: '90px', maxHeight: '140px', overflowY: 'auto', background: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderRadius: '4px', zIndex: 50, boxShadow: '0 4px 12px rgba(0,0,0,0.2)', color: 'var(--text-main)' }}>
              {availableYears.map(y => (
                <div
                  key={y}
                  onClick={() => { setSelectedYear(y); setIsOpen(false); }}
                  style={{ padding: '6px 12px', cursor: 'pointer', background: selectedYear === y ? 'var(--bg-surface2)' : 'transparent', color: 'var(--text-main)', fontSize: '14px', borderBottom: '1px solid var(--border-color)' }}
                >
                  {y}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div style={{ width: '100%', height: '220px', marginTop: '20px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={monthlyData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
            <XAxis dataKey="name" stroke="var(--text-muted)" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis stroke="var(--text-muted)" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} />
            <Tooltip
              cursor={{ fill: 'var(--bg-surface2)' }}
              contentStyle={{ background: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)' }}
            />
            <Bar dataKey="value" fill="var(--accent-color)" radius={[4, 4, 0, 0]} maxBarSize={40}
              label={{ position: 'top', fill: 'var(--text-main)', fontSize: 11, fontWeight: 'bold' }}>
              {monthlyData.map((_, index) => <Cell key={`cell-${index}`} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MonthlyBarChart;
