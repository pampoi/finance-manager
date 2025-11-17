import React from 'react';
import './Transaction.css';

const Transaction = ({ transaction, onDelete, formatMoney }) => {
  const sign = transaction.amount < 0 ? 'minus' : 'plus';
  
  return (
    <li className={sign}>
      <div className="transaction-content">
        <div className="transaction-text">
          <div>{transaction.text}</div>
          <small style={{ color: '#666', fontSize: '0.8rem' }}>
            {new Date(transaction.date).toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            })}
          </small>
        </div>
        <div className="transaction-amount">
          <span>
            {transaction.amount < 0 ? '-' : '+'}{formatMoney(transaction.amount)}
          </span>
          <button 
            className="delete-btn"
            onClick={() => onDelete(transaction.id)}
            aria-label="Hapus transaksi"
          >
            ×
          </button>
        </div>
      </div>
    </li>
  );
};

export default Transaction;