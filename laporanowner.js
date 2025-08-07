// Data untuk grafik
const salesData = {
    harian: {
        labels: ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'],
        data: [1200000, 1800000, 2500000, 2100000, 1900000, 1500000],
        title: 'Grafik Penjualan Hari Ini'
    },
    bulanan: {
        labels: ['Minggu 1', 'Minggu 2', 'Minggu 3', 'Minggu 4'],
        data: [8500000, 9200000, 7800000, 9500000],
        title: 'Grafik Penjualan Bulan Ini'
    },
    tahunan: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'],
        data: [28000000, 25000000, 27000000, 26000000, 29000000, 28450000, 25000000, 10000000, 0, 0, 0, 0],
        title: 'Grafik Penjualan Tahun Ini'
    }
};

// Inisialisasi grafik
const ctx = document.getElementById('salesChart').getContext('2d');
let salesChart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: salesData.bulanan.labels,
        datasets: [{
            label: 'Total Penjualan',
            data: salesData.bulanan.data,
            backgroundColor: 'rgba(255, 204, 0, 0.7)',
            borderColor: 'rgba(255, 204, 0, 1)',
            borderWidth: 1,
            borderRadius: 5
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    callback: function(value) {
                        return 'Rp' + (value / 1000000).toFixed(1) + 'jt';
                    }
                },
                grid: {
                    color: 'rgba(255, 255, 255, 0.1)'
                }
            },
            x: {
                grid: {
                    display: false
                }
            }
        },
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return 'Rp' + context.raw.toLocaleString('id-ID');
                    }
                }
            }
        }
    }
});

// Fungsi untuk mengubah tipe grafik
document.querySelectorAll('.chart-type-option').forEach(option => {
    option.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Hapus active dari semua opsi
        document.querySelectorAll('.chart-type-option').forEach(opt => {
            opt.classList.remove('active');
        });
        
        // Tambah active ke opsi yang dipilih
        this.classList.add('active');
        
        // Update teks tombol dropdown
        const dropdownButton = document.getElementById('chartTypeDropdown');
        dropdownButton.textContent = this.textContent;
        
        // Update data grafik
        const chartType = this.dataset.type;
        salesChart.data.labels = salesData[chartType].labels;
        salesChart.data.datasets[0].data = salesData[chartType].data;
        salesChart.update();
        
        // Update judul grafik
        document.getElementById('chartTitle').textContent = salesData[chartType].title;
    });
});