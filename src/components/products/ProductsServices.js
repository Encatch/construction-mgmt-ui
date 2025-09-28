import React, { useState } from 'react';
import './ProductsServices.css';
import '../../ScreenHeader.css';

const initialProducts = [
  { id: 1, name: 'Concrete', type: 'Product', price: 120 },
  { id: 2, name: 'Site Survey', type: 'Service', price: 250 },
];

function ProductsServices() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', type: 'Product', price: '' });
  const [showForm, setShowForm] = useState(false);

  const filtered = products.filter(p =>
    (typeFilter === 'All' || p.type === typeFilter) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreate = () => {
    setForm({ name: '', type: 'Product', price: '' });
    setEditingId(null);
    setShowForm(true);
  };

  const handleEdit = product => {
    setForm(product);
    setEditingId(product.id);
    setShowForm(true);
  };

  const handleDelete = id => {
    if (window.confirm('Delete this item?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (editingId) {
      setProducts(products.map(p => p.id === editingId ? { ...form, id: editingId } : p));
    } else {
      setProducts([...products, { ...form, id: Date.now() }]);
    }
    setShowForm(false);
  };

  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });
  return (
    <div className="products-services-screen">
      <div className="screen-header">
        <div className="header-left">
          <div className="screen-title">Products & Services</div>
          <div className="screen-date">{today}</div>
        </div>
        <div className="header-actions">
          <button onClick={handleCreate} className="primary">New Invoice</button>
        </div>
      </div>
      <div className="products-header">
        <input
          type="text"
          placeholder="Search products/services..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="search-input"
        />
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="type-filter">
          <option value="All">All Types</option>
          <option value="Product">Product</option>
          <option value="Service">Service</option>
        </select>
        <button onClick={handleCreate} className="primary">Add Product/Service</button>
      </div>
      <table className="products-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.type}</td>
              <td>${p.price}</td>
              <td>
                <button onClick={() => handleEdit(p)} className="edit">Edit</button>
                <button onClick={() => handleDelete(p.id)} className="delete">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {showForm && (
        <div className="product-modal">
          <form className="product-form" onSubmit={handleSubmit}>
            <h3>{editingId ? 'Update Product/Service' : 'Add Product/Service'}</h3>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
            <select name="type" value={form.type} onChange={handleChange} required>
              <option value="Product">Product</option>
              <option value="Service">Service</option>
            </select>
            <input name="price" value={form.price} onChange={handleChange} placeholder="Price" type="number" required />
            <div className="form-actions">
              <button type="submit" className="primary">{editingId ? 'Update' : 'Add'}</button>
              <button type="button" onClick={() => setShowForm(false)} className="secondary">Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default ProductsServices;
