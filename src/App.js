import React, { useState } from 'react';
import './App.css';
import InvoiceForm from './components/InvoiceForm';
import InvoicePreview from './components/InvoicePreview';

function App() {
  const [invoiceData, setInvoiceData] = useState({
    from: {
      name: '',
      address: '',
      city: '',
      state: '',
      zip: '',
      phone: '',
      email: ''
    },
    to: {
      name: '',
      address: '',
      city: '',
      state: '',
      zip: '',
      phone: '',
      email: ''
    },
    invoiceDetails: {
      number: `INV-${Math.floor(Math.random() * 10000)}`,
      date: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    },
    items: [
      { id: 1, description: '', quantity: 1, rate: 0, amount: 0 }
    ],
    taxRate: 0,
    notes: ''
  });

  const updateInvoiceData = (field, value) => {
    setInvoiceData(prevData => ({
      ...prevData,
      [field]: value
    }));
  };

  const updateNestedField = (section, field, value) => {
    setInvoiceData(prevData => ({
      ...prevData,
      [section]: {
        ...prevData[section],
        [field]: value
      }
    }));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Invoice Generator</h1>
        <p>Create professional invoices in seconds</p>
      </header>
      <div className="container">
        <InvoiceForm 
          invoiceData={invoiceData} 
          updateInvoiceData={updateInvoiceData}
          updateNestedField={updateNestedField}
          setInvoiceData={setInvoiceData}
        />
        <InvoicePreview invoiceData={invoiceData} />
      </div>
    </div>
  );
}

export default App;