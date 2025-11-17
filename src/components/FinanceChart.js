import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import './FinanceChart.css';

ChartJS.register(ArcElement, Tooltip, Legend);

const FinanceChart = ({ transactions }) => {
  // Calculate data for chart
  const income = transactions
    .filter(t => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = Math.abs(transactions
    .filter(t => t.amount < 0)
    .reduce((sum, t) => sum + t.amount, 0));

  const data = {
    labels: ['Pemasukan', 'Pengeluaran'],
    datasets: [
      {
        data: [income, expenses],
        backgroundColor: ['#2ecc71', '#e74c3c'],
        hoverBackgroundColor: ['#27ae60', '#c0392b'],
        borderWidth: 2,
        borderColor: '#fff',
        spacing: 2, // Beri sedikit jarak antara bagian
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom', // Pindah legend ke bawah
        labels: {
          padding: 20,
          boxWidth: 15,
          font: {
            size: 12,
            family: "'Arial', sans-serif"
          },
          color: '#333'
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
    cutout: '60%', // Buat donut chart lebih tipis
    layout: {
      padding: {
        top: 10,
        bottom: 10,
        left: 10,
        right: 10
      }
    }
  };

  return (
    <div className="chart-container">
      <h3>Pemasukan vs Pengeluaran</h3>
      <div className="chart-wrapper">
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
};

export default FinanceChart;