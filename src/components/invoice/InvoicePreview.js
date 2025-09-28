import './InvoicePreview.css';
import React from 'react';
import '../../ScreenHeader.css';

const InvoicePreview = ({ invoiceData }) => {
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });
  const calculateSubtotal = () => {
    return invoiceData.items.reduce((total, item) => total + item.amount, 0);
  };

  const calculateTax = () => {
    const subtotal = calculateSubtotal();
    return subtotal * (invoiceData.taxRate / 100);
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax();
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="invoice-preview">
      <div className="screen-header">
          <div className="header-left">
            <div className="screen-title">Invoice Preview</div>
            <div className="screen-date">{today}</div>
          </div>
          <div className="header-actions">
            <button className="primary">New Invoice</button>
            <button className="print" onClick={handlePrint} style={{ marginLeft: '12px' }}>Print Invoice</button>
          </div>
      </div>
      <div className="invoice">
        <div className="invoice-header">
          <div className="company-info">
            {invoiceData.logo && (
              <img src={invoiceData.logo} alt="Company Logo" className="company-logo-preview" />
            )}
            <h2>{invoiceData.from.name || 'Your Company Name'}</h2>
            <p>{invoiceData.from.address}</p>
            <p>{invoiceData.from.city}, {invoiceData.from.state} {invoiceData.from.zip}</p>
            <p>{invoiceData.from.phone}</p>
            <p>{invoiceData.from.email}</p>
          </div>
          <div className="invoice-title">
            <h1>INVOICE</h1>
            <div className="invoice-details">
              <p><strong>Invoice #:</strong> {invoiceData.invoiceDetails.number}</p>
              <p><strong>Date:</strong> {formatDate(invoiceData.invoiceDetails.date)}</p>
              <p><strong>Due Date:</strong> {formatDate(invoiceData.invoiceDetails.dueDate)}</p>
            </div>
          </div>
        </div>

        <div className="invoice-body">
          <div className="bill-to">
            <h3>Bill To:</h3>
            <p>{invoiceData.to.name || 'Client Name'}</p>
            <p>{invoiceData.to.address}</p>
            <p>{invoiceData.to.city}, {invoiceData.to.state} {invoiceData.to.zip}</p>
            <p>{invoiceData.to.phone}</p>
            <p>{invoiceData.to.email}</p>
          </div>

          <table className="invoice-items">
            <thead>
              <tr>
                <th>Description</th>
                <th>Quantity</th>
                <th>Rate</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {invoiceData.items.map((item, index) => (
                <tr key={index}>
                  <td>{item.description || 'Item description'}</td>
                  <td>{item.quantity}</td>
                  <td>${item.rate.toFixed(2)}</td>
                  <td>${item.amount.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="invoice-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${calculateSubtotal().toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Tax ({invoiceData.taxRate}%):</span>
              <span>${calculateTax().toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>${calculateTotal().toFixed(2)}</span>
            </div>
          </div>

          {invoiceData.notes && (
            <div className="invoice-notes">
              <h4>Notes:</h4>
              <p>{invoiceData.notes}</p>
            </div>
          )}
        </div>

        <div className="invoice-footer">
          <p>Thank you for your business!</p>
        </div>
      </div>
    </div>
  );
};

export default InvoicePreview;