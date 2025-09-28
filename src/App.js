import React, { useState } from 'react';
import './App.css';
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
  const [invoiceData, setInvoiceData] = useState({
    from: {
      name: '', address: '', city: '', state: '', zip: '', phone: '', email: ''
    },
    to: {
      name: '', address: '', city: '', state: '', zip: '', phone: '', email: ''
    },
    invoiceDetails: {
      number: `INV-${Math.floor(Math.random() * 10000)}`,
      date: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    },
    items: [ { id: 1, description: '', quantity: 1, rate: 0, amount: 0 } ],
    taxRate: 0,
    notes: ''
  });

  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const updateInvoiceData = (field, value) => {
    setInvoiceData(prevData => ({ ...prevData, [field]: value }));
  };

  const updateNestedField = (section, field, value) => {
    setInvoiceData(prevData => ({
      ...prevData,
      [section]: { ...prevData[section], [field]: value }
    }));
  };

  // Demo: add status to invoiceData for dashboard
  const invoices = [
    { ...invoiceData, status: 'Paid' },
    { ...invoiceData, status: 'Pending', invoiceDetails: { ...invoiceData.invoiceDetails, number: 'INV-1002', date: '2025-09-10', dueDate: '2025-09-20' }, to: { ...invoiceData.to, name: 'Client B' } },
    { ...invoiceData, status: 'Overdue', invoiceDetails: { ...invoiceData.invoiceDetails, number: 'INV-1003', date: '2025-08-01', dueDate: '2025-08-15' }, to: { ...invoiceData.to, name: 'Client C' } }
  ];

  return (
    <div className="App">
      <header className="App-header minimized">
        <div className="header-content">
          <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? '☰' : '☰'}
          </button>
          <img src={require('./logo.svg').default} alt="Logo" className="app-logo" />
          <h1>Invoice Generator</h1>
        </div>
      </header>
      <div className="main-layout">
        <nav className={sidebarOpen ? "sidebar expanded" : "sidebar collapsed"}>
          <ul>
            <li className={activeScreen === 'dashboard' ? 'active' : ''} onClick={() => setActiveScreen('dashboard')}>
              <span className="menu-icon" role="img" aria-label="dashboard">📊</span>
              {sidebarOpen && <span className="menu-label">Dashboard</span>}
            </li>
            <li className={activeScreen === 'invoices' ? 'active' : ''} onClick={() => setActiveScreen('invoices')}>
              <span className="menu-icon" role="img" aria-label="invoices">📝</span>
              {sidebarOpen && <span className="menu-label">Invoices</span>}
            </li>
            <li className={activeScreen === 'details' ? 'active' : ''} onClick={() => setActiveScreen('details')}>
              <span className="menu-icon" role="img" aria-label="details">🧾</span>
              {sidebarOpen && <span className="menu-label">Invoice Details</span>}
            </li>
            <li className={activeScreen === 'customers' ? 'active' : ''} onClick={() => setActiveScreen('customers')}>
              <span className="menu-icon" role="img" aria-label="customers">👥</span>
              {sidebarOpen && <span className="menu-label">Customers</span>}
            </li>
            <li className={activeScreen === 'products' ? 'active' : ''} onClick={() => setActiveScreen('products')}>
              <span className="menu-icon" role="img" aria-label="products">🛒</span>
              {sidebarOpen && <span className="menu-label">Products & Services</span>}
            </li>
            <li className={activeScreen === 'payment' ? 'active' : ''} onClick={() => setActiveScreen('payment')}>
              <span className="menu-icon" role="img" aria-label="payment">💳</span>
              {sidebarOpen && <span className="menu-label">Payments</span>}
            </li>
            <li className={activeScreen === 'report' ? 'active' : ''} onClick={() => setActiveScreen('report')}>
              <span className="menu-icon" role="img" aria-label="report">📈</span>
              {sidebarOpen && <span className="menu-label">Reports</span>}
            </li>
            <li className={activeScreen === 'settings' ? 'active' : ''} onClick={() => setActiveScreen('settings')}>
              <span className="menu-icon" role="img" aria-label="settings">⚙️</span>
              {sidebarOpen && <span className="menu-label">Settings</span>}
            </li>
            <li className={activeScreen === 'preview' ? 'active' : ''} onClick={() => setActiveScreen('preview')}>
              <span className="menu-icon" role="img" aria-label="preview">📄</span>
              {sidebarOpen && <span className="menu-label">Invoice Preview</span>}
            </li>
          </ul>
        </nav>
        <div className="screen-content">
          {activeScreen === 'dashboard' && (
            <Dashboard invoices={invoices} />
          )}
          {activeScreen === 'invoices' && (
            <Invoices />
          )}
          {activeScreen === 'products' && (
            <ProductsServices />
          )}
          {activeScreen === 'payment' && (
            <Payment />
          )}
          {activeScreen === 'report' && (
            <Report />
          )}
          {activeScreen === 'settings' && (
            <Settings />
          )}
          {activeScreen === 'customers' && (
            <Customers />
          )}
          {activeScreen === 'details' && (
            <InvoiceForm 
              invoiceData={invoiceData} 
              updateInvoiceData={updateInvoiceData}
              updateNestedField={updateNestedField}
              setInvoiceData={setInvoiceData}
              navigateToPreview={() => setActiveScreen('preview')}
            />
          )}
          {activeScreen === 'preview' && (
            <InvoicePreview invoiceData={invoiceData} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;