import React from 'react';
import { Bar } from 'react-chartjs-2';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend 
} from 'chart.js';
import './ExpenseByCategoryChart.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const ExpenseByCategoryChart = ({ transactions }) => {
  const expenseTransactions = transactions.filter(t => t.amount < 0);
  
  // Group by category (gunakan text sebagai kategori sementara)
  const expensesByCategory = {};
  expenseTransactions.forEach(transaction => {
    const category = transaction.category || transaction.text;
    if (!expensesByCategory[category]) {
      expensesByCategory[category] = 0;
    }
    expensesByCategory[category] += Math.abs(transaction.amount);
  });

  // Ambil hanya 5 kategori terbesar untuk menghindari chart terlalu penuh
  const topCategories = Object.entries(expensesByCategory)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5)
    .reduce((obj, [key, val]) => {
      obj[key] = val;
      return obj;
    }, {});

  const data = {
    labels: Object.keys(topCategories),
    datasets: [
      {
        label: 'Jumlah Pengeluaran',
        data: Object.values(topCategories),
        backgroundColor: '#e74c3c',
        borderColor: '#c0392b',
        borderWidth: 1,
        borderRadius: 5,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          boxWidth: 12,
          padding: 15,
          font: {
            size: 11
          }
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const value = context.raw;
            return new Intl.NumberFormat('id-ID', {
              style: 'currency',
              currency: 'IDR',
              minimumFractionDigits: 0,
              maximumFractionDigits: 0
            }).format(value);
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return 'Rp ' + value.toLocaleString('id-ID');
          }
        }
      },
      x: {
        ticks: {
          maxRotation: 45,
          minRotation: 45
        }
      }
    }
  };

  return (
    <div className="expense-chart-container">
      <h3>Pengeluaran per Kategori</h3>
      <div className="chart-wrapper">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

export default ExpenseByCategoryChart;