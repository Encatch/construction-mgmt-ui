import React from 'react';
import ItemRow from './ItemRow';

const InvoiceForm = ({ invoiceData, updateInvoiceData, updateNestedField, setInvoiceData }) => {
  const addItem = () => {
    const newItem = {
      id: invoiceData.items.length + 1,
      description: '',
      quantity: 1,
      rate: 0,
      amount: 0
    };
    
    setInvoiceData(prevData => ({
      ...prevData,
      items: [...prevData.items, newItem]
    }));
  };

  const removeItem = (id) => {
    if (invoiceData.items.length <= 1) return;
    
    setInvoiceData(prevData => ({
      ...prevData,
      items: prevData.items.filter(item => item.id !== id)
    }));
  };

  const updateItem = (id, field, value) => {
    setInvoiceData(prevData => {
      const updatedItems = prevData.items.map(item => {
        if (item.id === id) {
          const updatedItem = { ...item, [field]: value };
          
          // Calculate amount if quantity or rate changes
          if (field === 'quantity' || field === 'rate') {
            updatedItem.amount = updatedItem.quantity * updatedItem.rate;
          }
          
          return updatedItem;
        }
        return item;
      });
      
      return { ...prevData, items: updatedItems };
    });
  };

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

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="invoice-form">
      <h2>Invoice Details</h2>
      
      <div className="form-section">
        <h3>From</h3>
        <div className="form-grid">
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              value={invoiceData.from.name}
              onChange={(e) => updateNestedField('from', 'name', e.target.value)}
              placeholder="Your Company Name"
            />
          </div>
          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              value={invoiceData.from.address}
              onChange={(e) => updateNestedField('from', 'address', e.target.value)}
              placeholder="Street Address"
            />
          </div>
          <div className="form-group">
            <label>City</label>
            <input
              type="text"
              value={invoiceData.from.city}
              onChange={(e) => updateNestedField('from', 'city', e.target.value)}
              placeholder="City"
            />
          </div>
          <div className="form-group">
            <label>State</label>
            <input
              type="text"
              value={invoiceData.from.state}
              onChange={(e) => updateNestedField('from', 'state', e.target.value)}
              placeholder="State"
            />
          </div>
          <div className="form-group">
            <label>ZIP Code</label>
            <input
              type="text"
              value={invoiceData.from.zip}
              onChange={(e) => updateNestedField('from', 'zip', e.target.value)}
              placeholder="ZIP Code"
            />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input
              type="text"
              value={invoiceData.from.phone}
              onChange={(e) => updateNestedField('from', 'phone', e.target.value)}
              placeholder="Phone Number"
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={invoiceData.from.email}
              onChange={(e) => updateNestedField('from', 'email', e.target.value)}
              placeholder="Email Address"
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>Bill To</h3>
        <div className="form-grid">
          <div className="form-group">
            <label>Client Name</label>
            <input
              type="text"
              value={invoiceData.to.name}
              onChange={(e) => updateNestedField('to', 'name', e.target.value)}
              placeholder="Client Company Name"
            />
          </div>
          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              value={invoiceData.to.address}
              onChange={(e) => updateNestedField('to', 'address', e.target.value)}
              placeholder="Street Address"
            />
          </div>
          <div className="form-group">
            <label>City</label>
            <input
              type="text"
              value={invoiceData.to.city}
              onChange={(e) => updateNestedField('to', 'city', e.target.value)}
              placeholder="City"
            />
          </div>
          <div className="form-group">
            <label>State</label>
            <input
              type="text"
              value={invoiceData.to.state}
              onChange={(e) => updateNestedField('to', 'state', e.target.value)}
              placeholder="State"
            />
          </div>
          <div className="form-group">
            <label>ZIP Code</label>
            <input
              type="text"
              value={invoiceData.to.zip}
              onChange={(e) => updateNestedField('to', 'zip', e.target.value)}
              placeholder="ZIP Code"
            />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input
              type="text"
              value={invoiceData.to.phone}
              onChange={(e) => updateNestedField('to', 'phone', e.target.value)}
              placeholder="Phone Number"
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={invoiceData.to.email}
              onChange={(e) => updateNestedField('to', 'email', e.target.value)}
              placeholder="Email Address"
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>Invoice Information</h3>
        <div className="form-row">
          <div className="form-group">
            <label>Invoice Number</label>
            <input
              type="text"
              value={invoiceData.invoiceDetails.number}
              onChange={(e) => updateNestedField('invoiceDetails', 'number', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              value={invoiceData.invoiceDetails.date}
              onChange={(e) => updateNestedField('invoiceDetails', 'date', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Due Date</label>
            <input
              type="date"
              value={invoiceData.invoiceDetails.dueDate}
              onChange={(e) => updateNestedField('invoiceDetails', 'dueDate', e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>Items</h3>
        <table className="items-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Quantity</th>
              <th>Rate ($)</th>
              <th>Amount ($)</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {invoiceData.items.map(item => (
              <ItemRow
                key={item.id}
                item={item}
                updateItem={updateItem}
                removeItem={removeItem}
              />
            ))}
          </tbody>
        </table>
        <button onClick={addItem}>Add Item</button>
      </div>

      <div className="form-section">
        <h3>Tax & Notes</h3>
        <div className="form-row">
          <div className="form-group">
            <label>Tax Rate (%)</label>
            <input
              type="number"
              value={invoiceData.taxRate}
              onChange={(e) => updateInvoiceData('taxRate', parseFloat(e.target.value) || 0)}
              min="0"
              step="0.1"
            />
          </div>
        </div>
        <div className="form-group">
          <label>Notes</label>
          <textarea
            value={invoiceData.notes}
            onChange={(e) => updateInvoiceData('notes', e.target.value)}
            placeholder="Notes or terms and conditions"
            rows="3"
          />
        </div>
      </div>

      <div className="totals-section">
        <div className="total-row">
          <span>Subtotal:</span>
          <span>${calculateSubtotal().toFixed(2)}</span>
        </div>
        <div className="total-row">
          <span>Tax ({invoiceData.taxRate}%):</span>
          <span>${calculateTax().toFixed(2)}</span>
        </div>
        <div className="total-row grand-total">
          <span>Total:</span>
          <span>${calculateTotal().toFixed(2)}</span>
        </div>
      </div>

      <div className="action-buttons">
        <button className="print" onClick={handlePrint}>Print Invoice</button>
      </div>
    </div>
  );
};

export default InvoiceForm;