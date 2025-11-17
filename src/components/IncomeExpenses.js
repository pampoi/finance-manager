import React from 'react';
import './IncomeExpenses.css';

const IncomeExpenses = ({ income, expenses }) => {
  const formatMoney = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(Math.abs(amount));
  };

  return (
    <div className="inc-exp-container compact">
      <div>
        <h4>Pemasukan</h4>
        <p className="money plus">+{formatMoney(income)}</p>
      </div>
      <div>
        <h4>Pengeluaran</h4>
        <p className="money minus">-{formatMoney(expenses)}</p>
      </div>
    </div>
  );
};

export default IncomeExpenses;