import React from 'react';
import './Balance.css';

const Balance = ({ balance }) => {
  const formatMoney = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="balance compact">
      <h3>Saldo Anda</h3>
      <h2>{formatMoney(balance)}</h2>
    </div>
  );
};

export default Balance;