import React, { useState } from 'react';
import './MonthlySummary.css';

const MonthlySummary = ({ transactions }) => {
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));

  const filteredTransactions = transactions.filter(transaction => 
    transaction.date.startsWith(selectedMonth)
  );

  const monthlyIncome = filteredTransactions
    .filter(t => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlyExpenses = filteredTransactions
    .filter(t => t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const formatMoney = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="monthly-summary">
      <h3>Ringkasan Bulanan</h3>
      <div className="form-control">
        <label>Pilih Bulan:</label>
        <input
          type="month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        />
      </div>
      <div className="monthly-stats">
        <div className="stat">
          <span>Pemasukan:</span>
          <span className="money plus">{formatMoney(monthlyIncome)}</span>
        </div>
        <div className="stat">
          <span>Pengeluaran:</span>
          <span className="money minus">{formatMoney(monthlyExpenses)}</span>
        </div>
        <div className="stat">
          <span>Saldo Bulan Ini:</span>
          <span className={monthlyIncome - monthlyExpenses >= 0 ? 'money plus' : 'money minus'}>
            {formatMoney(monthlyIncome - monthlyExpenses)}
          </span>
        </div>
      </div>
    </div>
  );
};

// EKSPOR DEFAULT YANG BENAR
export default MonthlySummary;