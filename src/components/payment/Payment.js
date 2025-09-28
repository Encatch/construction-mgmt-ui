import React, { useState } from 'react';
import './Payment.css';
import '../../ScreenHeader.css';

const initialPayments = [
  { id: 'PAY-1001', invoice: 'INV-1001', amount: 500, method: 'Credit Card', date: '2025-09-20', status: 'Completed' },
  { id: 'PAY-1002', invoice: 'INV-1002', amount: 300, method: 'Bank Transfer', date: '2025-09-21', status: 'Pending' },
];

function Payment() {
  const [payments, setPayments] = useState(initialPayments);
  const [search, setSearch] = useState('');
  const [methodFilter, setMethodFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ invoice: '', amount: '', method: 'Credit Card', date: '', status: 'Completed' });
  const [editingId, setEditingId] = useState(null);

  const filtered = payments.filter(p =>
    (methodFilter === 'All' || p.method === methodFilter) &&
    (p.id.toLowerCase().includes(search.toLowerCase()) ||
     p.invoice.toLowerCase().includes(search.toLowerCase()))
  );

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreate = () => {
    setForm({ invoice: '', amount: '', method: 'Credit Card', date: '', status: 'Completed' });
    setEditingId(null);
    setShowForm(true);
  };

  const handleEdit = payment => {
    setForm(payment);
    setEditingId(payment.id);
    setShowForm(true);
  };

  const handleDelete = id => {
    if (window.confirm('Delete this payment?')) {
      setPayments(payments.filter(p => p.id !== id));
    }
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (editingId) {
      setPayments(payments.map(p => p.id === editingId ? { ...form, id: editingId } : p));
    } else {
      setPayments([...payments, { ...form, id: `PAY-${Date.now()}` }]);
    }
    setShowForm(false);
  };

  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });
  return (
    <div className="payment-screen">
      <div className="screen-header">
        <div className="header-left">
          <div className="screen-title">Payments</div>
          <div className="screen-date">{today}</div>
        </div>
        <div className="header-actions">
          <button onClick={handleCreate} className="primary">Record Payment</button>
        </div>
      </div>
      <div className="payment-header">
        <input
          type="text"
          placeholder="Search payments..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="search-input"
        />
        <select value={methodFilter} onChange={e => setMethodFilter(e.target.value)} className="method-filter">
          <option value="All">All Methods</option>
          <option value="Credit Card">Credit Card</option>
          <option value="Bank Transfer">Bank Transfer</option>
          <option value="Cheque">Cheque</option>
          <option value="Cash">Cash</option>
        </select>
        <button onClick={handleCreate} className="primary">Record Payment</button>
      </div>
      <table className="payment-table">
        <thead>
          <tr>
            <th>Payment Id</th>
            <th>Invoice</th>
            <th>Amount</th>
            <th>Method</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.invoice}</td>
              <td>${p.amount}</td>
              <td>{p.method}</td>
              <td>{p.date}</td>
              <td>{p.status}</td>
              <td>
                <button onClick={() => handleEdit(p)} className="edit">Edit</button>
                <button onClick={() => handleDelete(p.id)} className="delete">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {showForm && (
        <div className="payment-modal">
          <form className="payment-form" onSubmit={handleSubmit}>
            <h3>{editingId ? 'Update Payment' : 'Record Payment'}</h3>
            <input name="invoice" value={form.invoice} onChange={handleChange} placeholder="Invoice" required />
            <input name="amount" value={form.amount} onChange={handleChange} placeholder="Amount" type="number" required />
            <select name="method" value={form.method} onChange={handleChange} required>
              <option value="Credit Card">Credit Card</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Cheque">Cheque</option>
              <option value="Cash">Cash</option>
            </select>
            <input name="date" value={form.date} onChange={handleChange} placeholder="Date" type="date" required />
            <select name="status" value={form.status} onChange={handleChange} required>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
            </select>
            <div className="form-actions">
              <button type="submit" className="primary">{editingId ? 'Update' : 'Record'}</button>
              <button type="button" onClick={() => setShowForm(false)} className="secondary">Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Payment;
