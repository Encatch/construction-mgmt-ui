import React, { useState } from 'react';
import './Settings.css';
import '../../ScreenHeader.css';

const currencyOptions = ['USD', 'EUR', 'GBP', 'INR', 'AUD', 'CAD'];

const initialCompany = {
  name: '', taxId: '', address: '', phone: '', email: '', website: '', currency: 'USD'
};
const initialEmail = {
  subject: '', body: ''
};
const initialTaxRates = [
  { name: 'Standard', rate: 18, description: 'Default GST', id: 1 },
];

function Settings() {
  const [activeTab, setActiveTab] = useState('company');
  const [company, setCompany] = useState(initialCompany);
  const [email, setEmail] = useState(initialEmail);
  const [taxRates, setTaxRates] = useState(initialTaxRates);
  const [taxForm, setTaxForm] = useState({ name: '', rate: '', description: '' });

  const handleCompanyChange = e => {
    setCompany({ ...company, [e.target.name]: e.target.value });
  };
  const handleEmailChange = e => {
    setEmail({ ...email, [e.target.name]: e.target.value });
  };
  const handleTaxFormChange = e => {
    setTaxForm({ ...taxForm, [e.target.name]: e.target.value });
  };
  const handleAddTaxRate = e => {
    e.preventDefault();
    if (taxForm.name && taxForm.rate) {
      setTaxRates([...taxRates, { ...taxForm, id: Date.now() }]);
      setTaxForm({ name: '', rate: '', description: '' });
    }
  };

  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <div className="settings-screen">
      <div className="screen-header">
        <div className="header-left">
          <div className="screen-title">Settings</div>
          <div className="screen-date">{today}</div>
        </div>
      </div>
      <div className="settings-main">
        <div className="settings-tabs">
          <button className={activeTab === 'user' ? 'primary' : 'secondary'} onClick={() => setActiveTab('user')}>User Management</button>
          <button className={activeTab === 'tax' ? 'primary' : 'secondary'} onClick={() => setActiveTab('tax')}>Tax Settings</button>
          <button className={activeTab === 'currency' ? 'primary' : 'secondary'} onClick={() => setActiveTab('currency')}>Currency Settings</button>
          <button className={activeTab === 'email' ? 'primary' : 'secondary'} onClick={() => setActiveTab('email')}>Email Templates</button>
          <button className={activeTab === 'company' ? 'primary' : 'secondary'} onClick={() => setActiveTab('company')}>Company Settings</button>
        </div>
        <div className="settings-content">
        {activeTab === 'company' && (
          <form className="company-form">
            <h3>Company Settings</h3>
            <input name="name" value={company.name} onChange={handleCompanyChange} placeholder="Company Name" required />
            <input name="taxId" value={company.taxId} onChange={handleCompanyChange} placeholder="Tax ID" />
            <input name="address" value={company.address} onChange={handleCompanyChange} placeholder="Address" />
            <input name="phone" value={company.phone} onChange={handleCompanyChange} placeholder="Phone" />
            <input name="email" value={company.email} onChange={handleCompanyChange} placeholder="Email" />
            <input name="website" value={company.website} onChange={handleCompanyChange} placeholder="Website" />
            <select name="currency" value={company.currency} onChange={handleCompanyChange} required>
              {currencyOptions.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <button type="button" className="primary">Save Company Settings</button>
          </form>
        )}
        {activeTab === 'email' && (
          <form className="email-form">
            <h3>Email Templates</h3>
            <input name="subject" value={email.subject} onChange={handleEmailChange} placeholder="Invoice Email Subject" required />
            <textarea name="body" value={email.body} onChange={handleEmailChange} placeholder="Invoice Email Body" rows={5} required />
            <button type="button" className="primary">Save Email Template</button>
          </form>
        )}
        {activeTab === 'currency' && (
          <div className="currency-settings">
            <h3>Currency Settings</h3>
            <label>Base Currency:</label>
            <select value={company.currency} onChange={e => setCompany({ ...company, currency: e.target.value })}>
              {currencyOptions.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <div className="supported-currency">
              <strong>Supported Currencies:</strong> {currencyOptions.join(', ')}
            </div>
          </div>
        )}
        {activeTab === 'tax' && (
          <div className="tax-settings">
            <h3>Tax Settings</h3>
            <form className="tax-form" onSubmit={handleAddTaxRate}>
              <input name="name" value={taxForm.name} onChange={handleTaxFormChange} placeholder="Tax Rate Name" required />
              <input name="rate" value={taxForm.rate} onChange={handleTaxFormChange} placeholder="Rate (%)" type="number" required />
              <input name="description" value={taxForm.description} onChange={handleTaxFormChange} placeholder="Description" />
              <button type="submit" className="primary">Add Tax Rate</button>
            </form>
            <div className="current-tax-rates">
              <h4>Current Tax Rates</h4>
              <table className="tax-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Rate (%)</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {taxRates.map(tr => (
                    <tr key={tr.id}>
                      <td>{tr.name}</td>
                      <td>{tr.rate}</td>
                      <td>{tr.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {activeTab === 'user' && (
          <div className="user-management">
            <h3>User Management</h3>
            <div className="user-block">User management features go here.</div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}

export default Settings;
