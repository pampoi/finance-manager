import React, { useState } from 'react';
import './AddTransaction.css';

const AddTransaction = ({ onAddTransaction }) => {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('income');

  const onSubmit = (e) => {
    e.preventDefault();

    if (!text.trim() || !amount) {
      alert('Harap tambahkan deskripsi dan jumlah');
      return;
    }

    const transactionAmount = type === 'expense' ? -Math.abs(Number(amount)) : Math.abs(Number(amount));

    onAddTransaction({
      text: text.trim(),
      amount: transactionAmount,
      date: new Date().toISOString()
    });

    // Reset form
    setText('');
    setAmount('');
    setType('income');
  };

  return (
    <div className="add-transaction">
      <h3>Tambah Transaksi Baru</h3>
      <form onSubmit={onSubmit}>
        <div className="form-control">
          <label htmlFor="text">Deskripsi</label>
          <input
            type="text"
            id="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Masukkan deskripsi..."
          />
        </div>
        
        <div className="form-control">
          <label htmlFor="type">Jenis Transaksi</label>
          <select
            id="type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            style={{
              width: '100%',
              padding: '0.8rem',
              border: '1px solid #ddd',
              borderRadius: '5px',
              fontSize: '1rem'
            }}
          >
            <option value="income">Pemasukan</option>
            <option value="expense">Pengeluaran</option>
          </select>
        </div>

        <div className="form-control">
          <label htmlFor="amount">Jumlah (Rp)</label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Masukkan jumlah..."
            step="1000"
            min="0"
          />
        </div>

        <button className="btn">Tambah Transaksi</button>
      </form>
    </div>
  );
};

export default AddTransaction;