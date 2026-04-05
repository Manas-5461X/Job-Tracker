import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const STATUS_COLORS = {
  Applied: 'var(--color-blue)',
  Interviewing: 'var(--color-amber)',
  Offer: 'var(--accent-color)',
  Rejected: 'var(--color-red)',
};

const CustomPieLabel = ({ viewBox, total }) => {
  const { cx, cy } = viewBox;
  return (
    <g>
      <text x={cx} y={cy - 5} textAnchor="middle" fill="var(--text-main)" fontSize={22} fontWeight="900">{total}</text>
      <text x={cx} y={cy + 15} textAnchor="middle" fill="var(--text-muted)" fontSize={10}>TOTAL</text>
    </g>
  );
};

const PipelineDonut = ({ data }) => {
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="pie-container">
      <div className="recharts-wrapper">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              cx="50%" cy="50%"
              innerRadius={60} outerRadius={85}
              paddingAngle={2} dataKey="value"
              stroke="var(--bg-surface)" strokeWidth={2}
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={STATUS_COLORS[entry.name]} />
              ))}
              <recharts-label content={<CustomPieLabel total={total} />} position="center" />
            </Pie>
            <Tooltip
              cursor={{ fill: 'transparent' }}
              contentStyle={{ background: 'var(--bg-surface2)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)' }}
              itemStyle={{ color: 'var(--text-main)' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="pie-legend">
        {data.map(d => (
          <div key={d.name} className="legend-item">
            <div className="legend-color" style={{ background: STATUS_COLORS[d.name] }} />
            <span className="legend-label">{d.name}</span>
            <span className="legend-val">{d.value} ({total ? Math.round((d.value / total) * 100) : 0}%)</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PipelineDonut;
