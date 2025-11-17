import React from 'react';
import Transaction from './Transaction';
import './TransactionList.css';

const TransactionList = ({ transactions, onDeleteTransaction }) => {
  const formatMoney = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(Math.abs(amount));
  };

  if (transactions.length === 0) {
    return (
      <div className="transaction-list">
        <h3>Riwayat Transaksi</h3>
        <div className="no-transactions">
          Belum ada transaksi. Tambahkan transaksi pertama Anda!
        </div>
      </div>
    );
  }

  return (
    <div className="transaction-list">
      <h3>Riwayat Transaksi</h3>
      <ul className="list">
        {transactions.map(transaction => (
          <Transaction 
            key={transaction.id} 
            transaction={transaction} 
            onDelete={onDeleteTransaction}
            formatMoney={formatMoney}
          />
        ))}
      </ul>
    </div>
  );
};

export default TransactionList;