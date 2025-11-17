import React from 'react';
import './Header.css';

const Header = ({ isDark, onToggleDark }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div>
          <h1>Manajer Keuangan Pribadi</h1>
          <p>Kelola pemasukan dan pengeluaran Anda</p>
        </div>
        <button 
          className="dark-mode-toggle"
          onClick={onToggleDark}
        >
          {isDark ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
};

export default Header;