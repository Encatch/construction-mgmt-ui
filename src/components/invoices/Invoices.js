import React, { useState } from 'react';
import './Invoices.css';
import '../../ScreenHeader.css';

const initialInvoices = [
  { number: 'INV-1001', client: 'John Doe', date: '2025-09-10', status: 'Paid', amount: 500 },
  { number: 'INV-1002', client: 'Jane Smith', date: '2025-09-12', status: 'Pending', amount: 300 },
];

function Invoices() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [selected, setSelected] = useState([]);
  const filtered = initialInvoices.filter(inv =>
    (status === 'All' || inv.status === status) &&
    (inv.number.toLowerCase().includes(search.toLowerCase()) ||
      inv.client.toLowerCase().includes(search.toLowerCase()))
  );
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  const allSelected = selected.length === filtered.length && filtered.length > 0;
  const toggleSelectAll = () => {
    if (allSelected) setSelected([]);
    else setSelected(filtered.map(inv => inv.number));
  };
  const toggleSelect = (number) => {
    setSelected(selected.includes(number)
      ? selected.filter(n => n !== number)
      : [...selected, number]);
  };

  return (
    <div className="invoices-screen">
      <div className="screen-header">
        <div className="header-left">
          <div className="screen-title">Invoices</div>
          <div className="screen-date">{today}</div>
        </div>
        <div className="header-actions">
          <button className="primary">New Invoice</button>
        </div>
      </div>
      <div className="invoices-header" style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <input
            type="text"
            placeholder="Search invoices..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="search-input"
          />
          <select value={status} onChange={e => setStatus(e.target.value)} className="status-filter">
            <option value="All">All Status</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
            <option value="Overdue">Overdue</option>
          </select>
        </div>
        <button className="primary">Create Invoice</button>
      </div>
      <table className="invoices-table">
        <thead>
          <tr>
            <th><input type="checkbox" checked={allSelected} onChange={toggleSelectAll} /></th>
            <th>Invoice ID</th>
            <th>Customer</th>
            <th>Amount</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(inv => (
            <tr key={inv.number}>
              <td><input type="checkbox" checked={selected.includes(inv.number)} onChange={() => toggleSelect(inv.number)} /></td>
              <td>{inv.number}</td>
              <td>{inv.client}</td>
              <td>${inv.amount.toFixed(2)}</td>
              <td>{inv.date}</td>
              <td>{inv.status}</td>
              <td>
                <button className="edit">Edit</button>
                <button className="delete">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Invoices;
