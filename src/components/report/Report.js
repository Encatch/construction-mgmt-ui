import React, { useState } from 'react';
import './Report.css';
import '../../ScreenHeader.css';

const REPORT_TYPES = [
  {
    key: 'sales',
    label: 'Sales Report',
    description: 'View sales totals, trends, and performance.',
    icon: '📊'
  },
  {
    key: 'payment',
    label: 'Payment Report',
    description: 'Track all received and pending payments.',
    icon: '💳'
  },
  {
    key: 'tax',
    label: 'Tax Report',
    description: 'Review tax calculations and liabilities.',
    icon: '🧾'
  }
];

function Report() {
  const [activeReport, setActiveReport] = useState('sales');
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <div className="report-screen">
      <div className="screen-header">
        <div className="header-left">
          <div className="screen-title">Reports</div>
          <div className="screen-date">{today}</div>
        </div>
      </div>
      <div className="report-tiles">
        {REPORT_TYPES.map(rt => (
          <div
            key={rt.key}
            className={`report-tile ${rt.key}${activeReport === rt.key ? ' active' : ''}`}
            onClick={() => setActiveReport(rt.key)}
          >
            <div className="tile-icon" style={{ fontSize: '2.2rem', marginBottom: '10px' }}>{rt.icon}</div>
            <div className="tile-label">{rt.label}</div>
            <div className="tile-desc">{rt.description}</div>
            <button className="primary" onClick={e => {e.stopPropagation(); alert(`Generating ${rt.label}`);}}>Generated Report</button>
          </div>
        ))}
      </div>
      <div className="report-content">
        {activeReport === 'sales' && (
          <div className="report-block">Sales Report content goes here.</div>
        )}
        {activeReport === 'payment' && (
          <div className="report-block">Payment Report content goes here.</div>
        )}
        {activeReport === 'tax' && (
          <div className="report-block">Tax Report content goes here.</div>
        )}
      </div>
    </div>
  );
}

export default Report;
