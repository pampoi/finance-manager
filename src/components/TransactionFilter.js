import React, { useState } from 'react';
import './TransactionFilter.css';

const TransactionFilter = ({ onFilter }) => {
  const [filters, setFilters] = useState({
    type: '',
    search: '',
    month: '' // Kosongkan default untuk tampilkan semua transaksi
  });

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    // Convert month filter to date range
    const filterForAPI = { 
      type: newFilters.type,
      search: newFilters.search
    };
    
    if (newFilters.month) {
      const startDate = newFilters.month + '-01';
      const endDate = new Date(new Date(startDate).getFullYear(), new Date(startDate).getMonth() + 1, 0)
        .toISOString().split('T')[0];
      filterForAPI.startDate = startDate;
      filterForAPI.endDate = endDate;
    }
    
    onFilter(filterForAPI);
  };

  const clearFilters = () => {
    const clearedFilters = {
      type: '',
      search: '',
      month: ''
    };
    setFilters(clearedFilters);
    onFilter(clearedFilters);
  };

  return (
    <div className="filter-container">
      <h3>Filter Transaksi</h3>
      <div className="filter-grid">
        <div className="form-control">
          <input
            type="text"
            placeholder="Cari transaksi..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
          />
        </div>
        
        <div className="form-control">
          <select
            value={filters.type}
            onChange={(e) => handleFilterChange('type', e.target.value)}
          >
            <option value="">Semua Tipe</option>
            <option value="income">Pemasukan</option>
            <option value="expense">Pengeluaran</option>
          </select>
        </div>

        <div className="form-control">
          <input
            type="month"
            value={filters.month}
            onChange={(e) => handleFilterChange('month', e.target.value)}
            placeholder="Pilih bulan"
          />
        </div>

        <button 
          type="button" 
          className="btn-clear"
          onClick={clearFilters}
        >
          Hapus Filter
        </button>
      </div>
      
      {filters.month && (
        <div className="filter-info">
          Menampilkan transaksi bulan: <strong>{
            new Date(filters.month + '-01').toLocaleDateString('id-ID', { 
              month: 'long', 
              year: 'numeric' 
            })
          }</strong>
        </div>
      )}
    </div>
  );
};

export default TransactionFilter;