import React, { useState } from 'react';
import './App.css';
import axios from 'axios';
import InvoiceForm from './components/invoice/InvoiceForm';
import InvoicePreview from './components/invoice/InvoicePreview';
import Dashboard from './components/dashboard/Dashboard';
import Customers from './components/customers/Customers';
import ProductsServices from './components/products/ProductsServices';
import Payment from './components/payment/Payment';
import Report from './components/report/Report';
import Settings from './components/settings/Settings';
import Invoices from './components/invoices/Invoices';

function App() {
  const [token, setToken] = useState(localStorage.getItem('jwtToken'));
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [error, setError] = useState('');

  const [invoiceData, setInvoiceData] = useState({
    from: { name: '', address: '', city: '', state: '', zip: '', phone: '', email: '' },
    to: { name: '', address: '', city: '', state: '', zip: '', phone: '', email: '' },
    invoiceDetails: {
      number: `INV-${Math.floor(Math.random() * 10000)}`,
      date: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    },
    items: [{ id: 1, description: '', quantity: 1, rate: 0, amount: 0 }],
    taxRate: 0,
    notes: ''
  });

  const updateInvoiceData = (field, value) => {
    setInvoiceData(prevData => ({ ...prevData, [field]: value }));
  };

  const updateNestedField = (section, field, value) => {
    setInvoiceData(prevData => ({
      ...prevData,
      [section]: { ...prevData[section], [field]: value }
    }));
  };

  const invoices = [
    { ...invoiceData, status: 'Paid' },
    { ...invoiceData, status: 'Pending', invoiceDetails: { ...invoiceData.invoiceDetails, number: 'INV-1002', date: '2025-09-10', dueDate: '2025-09-20' }, to: { ...invoiceData.to, name: 'Client B' } },
    { ...invoiceData, status: 'Overdue', invoiceDetails: { ...invoiceData.invoiceDetails, number: 'INV-1003', date: '2025-08-01', dueDate: '2025-08-15' }, to: { ...invoiceData.to, name: 'Client C' } }
  ];

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8080/auth/login', {
        username,
        password
      }, {
        headers: { 'Content-Type': 'application/json' }
      });

      const receivedToken = response.data.token;
      localStorage.setItem('jwtToken', receivedToken);
      setToken(receivedToken);
      setError('');
    } catch (err) {
      setError('Login failed. Please check your credentials.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('jwtToken');
    setToken(null);
    setUsername('');
    setPassword('');
  };

  if (!token) {
    return (
      <div className="login-container">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <input type="text" placeholder="Username" value={username}
            onChange={(e) => setUsername(e.target.value)} required /><br />
          <input type="password" placeholder="Password" value={password}
            onChange={(e) => setPassword(e.target.value)} required /><br />
          <button type="submit">Login</button>
        </form>
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </div>
    );
  }

  return (
    <div className="App">
      <header className="App-header minimized">
        <div className="header-content">
          <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? '☰' : '☰'}
          </button>
          <img src={require('./logo.svg').default} alt="Logo" className="app-logo" />
          <h1>Invoice Generator</h1>
          <button className="logout-button" onClick={handleLogout}>Logout</button>
        </div>
      </header>
      <div className="main-layout">
        <nav className={sidebarOpen ? "sidebar expanded" : "sidebar collapsed"}>
          <ul>
            <li className={activeScreen === 'dashboard' ? 'active' : ''} onClick={() => setActiveScreen('dashboard')}>
              <span role="img" aria-label="dashboard">📊</span>{sidebarOpen && <span>Dashboard</span>}
            </li>
            <li className={activeScreen === 'invoices' ? 'active' : ''} onClick={() => setActiveScreen('invoices')}>
              <span role="img" aria-label="invoices">📝</span>{sidebarOpen && <span>Invoices</span>}
            </li>
            <li className={activeScreen === 'details' ? 'active' : ''} onClick={() => setActiveScreen('details')}>
              <span role="img" aria-label="details">🧾</span>{sidebarOpen && <span>Invoice Details</span>}
            </li>
            <li className={activeScreen === 'customers' ? 'active' : ''} onClick={() => setActiveScreen('customers')}>
              <span role="img" aria-label="customers">👥</span>{sidebarOpen && <span>Customers</span>}
            </li>
            <li className={activeScreen === 'products' ? 'active' : ''} onClick={() => setActiveScreen('products')}>
              <span role="img" aria-label="products">🛒</span>{sidebarOpen && <span>Products & Services</span>}
            </li>
            <li className={activeScreen === 'payment' ? 'active' : ''} onClick={() => setActiveScreen('payment')}>
              <span role="img" aria-label="payment">💳</span>{sidebarOpen && <span>Payments</span>}
            </li>
            <li className={activeScreen === 'report' ? 'active' : ''} onClick={() => setActiveScreen('report')}>
              <span role="img" aria-label="report">📈</span>{sidebarOpen && <span>Reports</span>}
            </li>
            <li className={activeScreen === 'settings' ? 'active' : ''} onClick={() => setActiveScreen('settings')}>
              <span role="img" aria-label="settings">⚙️</span>{sidebarOpen && <span>Settings</span>}
            </li>
            <li className={activeScreen === 'preview' ? 'active' : ''} onClick={() => setActiveScreen('preview')}>
              <span role="img" aria-label="preview">📄</span>{sidebarOpen && <span>Invoice Preview</span>}
            </li>
          </ul>
        </nav>
        <div className="screen-content">
          {activeScreen === 'dashboard' && <Dashboard invoices={invoices} />}
          {activeScreen === 'invoices' && <Invoices />}
          {activeScreen === 'products' && <ProductsServices />}
          {activeScreen === 'payment' && <Payment />}
          {activeScreen === 'report' && <Report />}
          {activeScreen === 'settings' && <Settings />}
          {activeScreen === 'customers' && <Customers />}
          {activeScreen === 'details' && (
            <InvoiceForm
              invoiceData={invoiceData}
              updateInvoiceData={updateInvoiceData}
              updateNestedField={updateNestedField}
              setInvoiceData={setInvoiceData}
              navigateToPreview={() => setActiveScreen('preview')}
            />
          )}
          {activeScreen === 'preview' && <InvoicePreview invoiceData={invoiceData} />}
        </div>
      </div>
    </div>
  );
}

export default App;
