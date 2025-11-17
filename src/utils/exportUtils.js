export const exportToCSV = (transactions) => {
  // Headers dengan format yang jelas
  const headers = [
    'Tanggal',
    'Deskripsi', 
    'Tipe',
    'Jumlah (Rp)',
    'Kategori'
  ];
  
  // Process data transaksi dengan format yang optimal
  const csvData = transactions.map(transaction => {
    // Format tanggal Indonesia
    const date = new Date(transaction.date);
    const formattedDate = date.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
    
    // Handle amount - format number dengan benar
    const amount = Math.abs(transaction.amount);
    // Simpan sebagai number tanpa titik (50000) tapi dengan format currency di header
    const amountValue = amount;
    
    // Handle text - escape quotes untuk CSV
    const description = `"${transaction.text.replace(/"/g, '""')}"`;
    
    // Tipe transaksi
    const type = transaction.amount > 0 ? 'Pemasukan' : 'Pengeluaran';
    
    // Kategori
    const category = transaction.category || 'Umum';
    
    return [
      formattedDate,
      description,
      type,
      amountValue, // Simpan sebagai number murni
      category
    ];
  });

  // Buat CSV content dengan BOM untuk Excel compatibility
  const csvContent = [headers, ...csvData]
    .map(row => row.join(','))
    .join('\n');

  // Create dan download file
  const blob = new Blob(['\uFEFF' + csvContent], { 
    type: 'text/csv;charset=utf-8;' 
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `laporan-keuangan-${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};