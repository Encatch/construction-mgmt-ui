import React, { useState } from 'react';
import './Customers.css';
import '../../ScreenHeader.css';

const initialCustomers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', phone: '555-1234', location: 'New York' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '555-5678', location: 'Los Angeles' },
];

function Customers() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', location: '' });
  const [showForm, setShowForm] = useState(false);

  const filtered = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search) ||
    c.location.toLowerCase().includes(search.toLowerCase())
  );

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreate = () => {
    setForm({ name: '', email: '', phone: '', location: '' });
    setEditingId(null);
    setShowForm(true);
  };

  const handleEdit = customer => {
    setForm(customer);
    setEditingId(customer.id);
    setShowForm(true);
  };

  const handleDelete = id => {
    if (window.confirm('Delete this customer?')) {
      setCustomers(customers.filter(c => c.id !== id));
    }
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (editingId) {
      setCustomers(customers.map(c => c.id === editingId ? { ...form, id: editingId } : c));
    } else {
      setCustomers([...customers, { ...form, id: Date.now() }]);
    }
    setShowForm(false);
  };

  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });
  return (
    <div className="customers-screen">
      <div className="screen-header">
        <div className="header-left">
          <div className="screen-title">Customers</div>
          <div className="screen-date">{today}</div>
        </div>
        <div className="header-actions">
          <button className="primary">New Invoice</button>
        </div>
      </div>
      <div className="customers-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <input
            type="text"
            placeholder="Search customers..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="search-input"
          />
          <button onClick={handleCreate} className="primary">New Customer</button>
        </div>
      </div>
      <table className="customers-table">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Location</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(c => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td>{c.location}</td>
              <td>
                <button onClick={() => handleEdit(c)} className="edit">Edit</button>
                <button onClick={() => handleDelete(c.id)} className="delete">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {showForm && (
        <div className="customer-modal">
          <form className="customer-form" onSubmit={handleSubmit}>
            <h3>{editingId ? 'Update Customer' : 'Create Customer'}</h3>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Customer Name" required />
            <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" required />
            <input name="location" value={form.location} onChange={handleChange} placeholder="Location" required />
            <div className="form-actions">
              <button type="submit" className="primary">{editingId ? 'Update' : 'Create'}</button>
              <button type="button" onClick={() => setShowForm(false)} className="secondary">Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Customers;
