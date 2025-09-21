import React from 'react';

const ItemRow = ({ item, updateItem, removeItem }) => {
  return (
    <tr>
      <td>
        <input
          type="text"
          value={item.description}
          onChange={(e) => updateItem(item.id, 'description', e.target.value)}
          placeholder="Item description"
        />
      </td>
      <td>
        <input
          type="number"
          value={item.quantity}
          onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value) || 0)}
          min="1"
        />
      </td>
      <td>
        <input
          type="number"
          value={item.rate}
          onChange={(e) => updateItem(item.id, 'rate', parseFloat(e.target.value) || 0)}
          min="0"
          step="0.01"
        />
      </td>
      <td>
        <input
          type="number"
          value={item.amount.toFixed(2)}
          readOnly
          className="amount-field"
        />
      </td>
      <td>
        <button 
          className="secondary" 
          onClick={() => removeItem(item.id)}
          disabled={item.id === 1}
        >
          Remove
        </button>
      </td>
    </tr>
  );
};

export default ItemRow;