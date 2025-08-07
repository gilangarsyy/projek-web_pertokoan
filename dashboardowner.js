// Import Chart.js dari CDN
document.write('<script src="https://cdn.jsdelivr.net/npm/chart.js"><\/script>');

// Data dummy untuk simulasi
const dummyData = {
  salesData: {
    labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
    weekly: [700000, 650000, 600000, 550000, 500000, 450000, 400000],
    monthly: [1200000, 1100000, 1050000, 950000, 1250000, 1150000, 1000000, 900000, 1300000, 1400000],
    yearly: [15000000, 14500000, 15500000, 16000000, 16500000, 17000000, 17500000, 18000000, 18500000, 19000000, 19500000, 20000000]
  },
  topProducts: [
    { name: 'Kopi Arabica 250gr', sold: 45, revenue: 1125000, profit: 337500 },
    { name: 'Teh Hijau Premium', sold: 32, revenue: 960000, profit: 288000 },
    { name: 'Gula Aren 500gr', sold: 28, revenue: 420000, profit: 126000 },
    { name: 'Susu Almond', sold: 25, revenue: 625000, profit: 187500 },
    { name: 'Biskuit Gandum', sold: 20, revenue: 300000, profit: 90000 }
  ],
  recentTransactions: [
    { id: '#TRX-2024-058', time: '10 Jun, 15:20', amount: 325000, cashier: 'Admin1' },
    { id: '#TRX-2024-057', time: '10 Jun, 14:45', amount: 175000, cashier: 'Kasir1' },
    { id: '#TRX-2024-056', time: '10 Jun, 13:30', amount: 420000, cashier: 'Admin1' },
    { id: '#TRX-2024-055', time: '10 Jun, 12:15', amount: 250000, cashier: 'Kasir2' },
    { id: '#TRX-2024-054', time: '10 Jun, 11:05', amount: 180000, cashier: 'Kasir1' }
  ],
  activities: [
    { icon: 'bi-cash-coin', time: '10 menit lalu', desc: 'Transaksi besar Rp1.250.000 oleh Admin1' },
    { icon: 'bi-box-seam', time: '35 menit lalu', desc: 'Stok produk "Kopi Arabica" diperbarui' },
    { icon: 'bi-exclamation-triangle', time: '1 jam lalu', desc: '5 produk hampir habis' },
    { icon: 'bi-person-plus', time: '2 jam lalu', desc: 'Admin baru ditambahkan' }
  ]
};

// Fungsi untuk mengupdate waktu terakhir diperbarui
function updateLastUpdated() {
  const now = new Date();
  const options = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  };
  document.getElementById('last-updated').textContent = now.toLocaleDateString('id-ID', options);
}

// Fungsi untuk memformat angka ke format Rupiah
function formatRupiah(amount) {
  return 'Rp' + amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

document.addEventListener('DOMContentLoaded', function() {
    // Data penjualan untuk 7 hari terakhir
    const salesData = {
        labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
        datasets: [{
            label: 'Penjualan (Rp)',
            data: [550000, 600000, 450000, 500000, 650000, 700000, 400000],
            backgroundColor: [
                'rgba(255, 193, 7, 0.8)',
                'rgba(255, 193, 7, 0.8)',
                'rgba(255, 193, 7, 0.8)',
                'rgba(255, 193, 7, 0.8)',
                'rgba(255, 193, 7, 0.8)',
                'rgba(255, 193, 7, 0.8)',
                'rgba(255, 193, 7, 0.8)'
            ],
            borderColor: [
                'rgba(255, 193, 7, 1)',
                'rgba(255, 193, 7, 1)',
                'rgba(255, 193, 7, 1)',
                'rgba(255, 193, 7, 1)',
                'rgba(255, 193, 7, 1)',
                'rgba(255, 193, 7, 1)',
                'rgba(255, 193, 7, 1)'
            ],
            borderWidth: 0,
            borderRadius: 8,
            barPercentage: 0.6,
            categoryPercentage: 0.7
        }]
    };

    // Konfigurasi grafik
    const config = {
        type: 'bar',
        data: salesData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'Rp ' + context.raw.toLocaleString('id-ID');
                        }
                    },
                    displayColors: false,
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleFont: {
                        size: 12
                    },
                    bodyFont: {
                        size: 14,
                        weight: 'bold'
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 300000,
                    max: 700000,
                    ticks: {
                        stepSize: 50000,
                        callback: function(value) {
                            return 'Rp ' + value.toLocaleString('id-ID');
                        },
                        color: '#ffffff',
                        font: {
                            size: 12
                        }
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)',
                        drawBorder: false
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#ffffff',
                        font: {
                            size: 13
                        }
                    }
                }
            }
        }
    };

    // Inisialisasi grafik
    const ctx = document.createElement('canvas');
    const chartContainer = document.querySelector('.chart-container');
    chartContainer.innerHTML = '';
    chartContainer.appendChild(ctx);
    
    // Styling canvas untuk mengisi seluruh container
    ctx.style.width = '100%';
    ctx.style.height = '100%';
    
    new Chart(ctx, config);

    // Dropdown functionality
    const chartDropdown = document.getElementById('chartDropdown');
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    
    dropdownItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            chartDropdown.textContent = this.textContent;
            
            // Di sini Anda bisa menambahkan logika untuk mengubah data grafik
            // berdasarkan pilihan periode (minggu/bulan/tahun)
            console.log('Periode diubah ke: ' + this.textContent);
        });
    });
});


// Fungsi untuk memuat data produk terlaris
function loadTopProducts() {
  const tbody = document.querySelector('.table-responsive tbody');
  tbody.innerHTML = '';
  
  dummyData.topProducts.forEach(product => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${product.name}</td>
      <td>${product.sold}</td>
      <td>${formatRupiah(product.revenue)}</td>
      <td class="text-success">${formatRupiah(product.profit)}</td>
    `;
    tbody.appendChild(row);
  });
}

// Fungsi untuk memuat transaksi terakhir
function loadRecentTransactions() {
  const tbody = document.querySelector('.transaction-table tbody');
  tbody.innerHTML = '';
  
  dummyData.recentTransactions.forEach(trans => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${trans.id}</td>
      <td>${trans.time}</td>
      <td>${formatRupiah(trans.amount)}</td>
      <td>${trans.cashier}</td>
    `;
    tbody.appendChild(row);
  });
}

// Fungsi untuk memuat aktivitas terkini
function loadRecentActivities() {
  const container = document.querySelector('.activity-list');
  container.innerHTML = '';
  
  dummyData.activities.forEach(activity => {
    const item = document.createElement('div');
    item.className = 'd-flex mb-3';
    item.innerHTML = `
      <div class="flex-shrink-0 text-warning me-3">
        <i class="bi ${activity.icon}" style="font-size: 1.5rem;"></i>
      </div>
      <div>
        <small class="text-muted">${activity.time}</small>
        <p class="mb-0">${activity.desc}</p>
      </div>
    `;
    container.appendChild(item);
  });
}

// Fungsi untuk mengupdate statistik cepat
function updateQuickStats() {
  // Hitung total penjualan dari data dummy
  const totalSales = dummyData.salesData.weekly.reduce((a, b) => a + b, 0);
  const totalProfit = Math.round(totalSales * 0.3); // Asumsi laba 30%
  
  document.querySelector('.stat-card:nth-child(1) h3').textContent = formatRupiah(totalSales);
  document.querySelector('.stat-card:nth-child(2) h3').textContent = formatRupiah(totalProfit);
  document.querySelector('.stat-card:nth-child(3) h3').textContent = dummyData.topProducts.length;
  document.querySelector('.stat-card:nth-child(4) h3').textContent = '5'; // Jumlah karyawan tetap
}

// Fungsi untuk menangani perubahan periode grafik
function setupChartPeriodToggle() {
  const dropdownItems = document.querySelectorAll('.dropdown-menu a');
  
  dropdownItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      const btn = document.getElementById('chartDropdown');
      btn.textContent = this.textContent;
      initSalesChart(); // Render ulang grafik dengan periode baru
    });
  });
}

// Fungsi untuk inisialisasi semua komponen
function initDashboard() {
  updateLastUpdated();
  initSalesChart();
  loadTopProducts();
  loadRecentTransactions();
  loadRecentActivities();
  updateQuickStats();
  setupChartPeriodToggle();
  
  // Update data setiap 5 menit (simulasi)
  setInterval(() => {
    updateQuickStats();
    document.getElementById('last-updated').textContent = 'Memperbarui data...';
    setTimeout(updateLastUpdated, 2000);
  }, 300000);
}

// Jalankan inisialisasi ketika DOM siap
document.addEventListener('DOMContentLoaded', initDashboard);