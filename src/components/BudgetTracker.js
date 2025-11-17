import React, { useState } from 'react';
import './BudgetTracker.css';


const BudgetTracker = ({ expenses, income }) => {
  const [monthlyBudget, setMonthlyBudget] = useState(0);
  const spent = Math.abs(expenses);
  const remaining = monthlyBudget - spent;
  const percentage = monthlyBudget > 0 ? (spent / monthlyBudget) * 100 : 0;

  const formatMoney = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="budget-tracker">
      <h3>Tracker Budget Bulanan</h3>
      <div className="form-control">
        <label>Set Budget Bulanan:</label>
        <input
          type="number"
          value={monthlyBudget}
          onChange={(e) => setMonthlyBudget(Number(e.target.value))}
          placeholder="Masukkan budget bulanan"
        />
      </div>
      {monthlyBudget > 0 && (
        <div className="budget-progress">
          <div className="progress-info">
            <span>Terpakai: {percentage.toFixed(1)}%</span>
            <span>Sisa: {formatMoney(remaining)}</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${Math.min(percentage, 100)}%` }}
            ></div>
          </div>
          <div className="budget-stats">
            <small>Budget: {formatMoney(monthlyBudget)}</small>
            <small>Terpakai: {formatMoney(spent)}</small>
          </div>
        </div>
      )}
    </div>
  );
};

// EKSPOR DEFAULT YANG BENAR
export default BudgetTracker;