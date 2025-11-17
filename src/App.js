import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Balance from './components/Balance';
import IncomeExpenses from './components/IncomeExpenses';
import TransactionList from './components/TransactionList';
import AddTransaction from './components/AddTransaction';
import FinanceChart from './components/FinanceChart';
import MonthlySummary from './components/MonthlySummary';
import BudgetTracker from './components/BudgetTracker';
import TransactionFilter from './components/TransactionFilter';
import ExpenseByCategoryChart from './components/ExpenseByCategoryChart';
import { useDarkMode } from './hooks/useDarkMode';
import { exportToCSV } from './utils/exportUtils';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [isDark, setIsDark] = useDarkMode();
  const [activeView, setActiveView] = useState('overview');

  useEffect(() => {
    const savedTransactions = JSON.parse(localStorage.getItem('transactions'));
    if (savedTransactions) {
      setTransactions(savedTransactions);
      setFilteredTransactions(savedTransactions);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
    setFilteredTransactions(transactions);
  }, [transactions]);

  const addTransaction = (transaction) => {
    const newTransaction = {
      id: Math.random().toString(36).substr(2, 9),
      ...transaction
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(transaction => transaction.id !== id));
  };

  const handleFilter = (filters) => {
  let filtered = transactions;
  
  if (filters.search) {
    filtered = filtered.filter(t => 
      t.text.toLowerCase().includes(filters.search.toLowerCase())
    );
  }
  
  if (filters.type) {
    filtered = filtered.filter(t => 
      filters.type === 'income' ? t.amount > 0 : t.amount < 0
    );
  }
  
  // Handle date range dari filter bulan
  if (filters.startDate && filters.endDate) {
    filtered = filtered.filter(t => 
      t.date >= filters.startDate && t.date <= filters.endDate
    );
  }
  
  setFilteredTransactions(filtered);
};

  const calculateBalance = () => {
    return transactions.reduce((total, transaction) => total + transaction.amount, 0);
  };

  const calculateIncome = () => {
    return transactions
      .filter(transaction => transaction.amount > 0)
      .reduce((total, transaction) => total + transaction.amount, 0);
  };

  const calculateExpenses = () => {
    return transactions
      .filter(transaction => transaction.amount < 0)
      .reduce((total, transaction) => total + transaction.amount, 0);
  };

  return (
    <div className={`App ${isDark ? 'dark-mode' : ''}`}>
      <Header isDark={isDark} onToggleDark={() => setIsDark(!isDark)} />
      
      <div className="nav-tabs">
        <button 
          className={`tab-button ${activeView === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveView('overview')}
        >
          📊 Overview
        </button>
        <button 
          className={`tab-button ${activeView === 'transactions' ? 'active' : ''}`}
          onClick={() => setActiveView('transactions')}
        >
          💰 Transaksi
        </button>
      </div>

      <div className="container">
        {activeView === 'overview' && (
          <div className="overview-grid">
            <div className="grid-row">
              <div className="grid-col balance-col">
                <Balance balance={calculateBalance()} />
              </div>
              <div className="grid-col inc-exp-col">
                <IncomeExpenses 
                  income={calculateIncome()} 
                  expenses={calculateExpenses()} 
                />
              </div>
            </div>

            <div className="grid-row">
              <div className="grid-col">
                <MonthlySummary transactions={transactions} />
              </div>
              <div className="grid-col">
                <BudgetTracker expenses={calculateExpenses()} income={calculateIncome()} />
              </div>
            </div>

            <div className="grid-row">
              <div className="grid-col chart-col">
                <FinanceChart transactions={transactions} />
              </div>
              <div className="grid-col chart-col">
                <ExpenseByCategoryChart transactions={filteredTransactions} />
              </div>
            </div>

            <div className="grid-row">
              <div className="grid-col full-width">
                <div className="export-section">
                  <button 
                    className="export-btn"
                    onClick={() => exportToCSV(transactions)}
                  >
                    📥 Export Laporan CSV
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeView === 'transactions' && (
          <div className="transactions-view">
            <div className="transactions-grid">
              <div className="transactions-sidebar">
                <AddTransaction onAddTransaction={addTransaction} />
                <TransactionFilter onFilter={handleFilter} />
              </div>
              <div className="transactions-main">
                <TransactionList 
                  transactions={filteredTransactions} 
                  onDeleteTransaction={deleteTransaction}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;