// script/laporan.js

document.addEventListener('DOMContentLoaded', function() {
    // Inisialisasi semua komponen
    let currentView = 'daily'; // default view
    let salesChart = initializeSalesChart(currentView);
    
    // Setup view switcher
    setupViewSwitcher(salesChart);
    
    // Setup filter tanggal
    initializeDateFilters(salesChart);
    
    // Setup tombol export
    setupExportButton(salesChart);
    
    // Setup tombol refresh
    setupRefreshButton(salesChart);
    
    // Responsive behavior
    window.addEventListener('resize', function() {
        salesChart.update();
    });
});

// ==================== CHART INITIALIZATION ====================

function initializeSalesChart(viewType) {
    const ctx = document.getElementById('salesChart').getContext('2d');
    
    // Data dummy untuk berbagai view
    const data = getChartData(viewType);
    
    return new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.labels,
            datasets: [{
                label: 'Penjualan',
                data: data.values,
                borderColor: '#0d6efd',
                backgroundColor: 'rgba(13,110,253,0.15)',
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#fff',
                pointBorderColor: '#0d6efd',
                pointBorderWidth: 2,
                pointRadius: data.pointRadius,
                pointHoverRadius: 7,
                borderWidth: 3
            }]
        },
        options: getChartOptions(viewType)
    });
}

function getChartData(viewType) {
    // Data dummy - dalam aplikasi nyata ini akan dari API
    switch(viewType) {
        case 'daily':
            return {
                labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
                values: [400000, 520000, 300000, 600000, 450000, 700000, 350000],
                pointRadius: 5
            };
        case 'weekly':
            return {
                labels: ['Minggu 1', 'Minggu 2', 'Minggu 3', 'Minggu 4'],
                values: [2500000, 3200000, 2800000, 3500000],
                pointRadius: 5
            };
        case 'monthly':
            return {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
                values: [12000000, 15000000, 13500000, 14500000, 16000000, 17500000, 
                         14000000, 15500000, 16500000, 18000000, 19000000, 22000000],
                pointRadius: 4
            };
        case 'yearly':
            return {
                labels: ['2020', '2021', '2022', '2023', '2024'],
                values: [150000000, 180000000, 210000000, 240000000, 280000000],
                pointRadius: 6
            };
        default:
            return getChartData('daily');
    }
}

function getChartOptions(viewType) {
    const baseOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return 'Rp ' + context.raw.toLocaleString('id-ID');
                    }
                },
                backgroundColor: 'rgba(0,0,0,0.8)',
                titleColor: '#fff',
                bodyColor: '#fff',
                padding: 12,
                cornerRadius: 8,
                displayColors: false
            }
        },
        scales: {
            x: {
                ticks: { color: '#ffffff' },
                grid: { color: 'rgba(255,255,255,0.1)' }
            },
            y: {
                ticks: {
                    color: '#ffffff',
                    callback: function(value) {
                        // Format berbeda untuk view tahunan
                        if (viewType === 'yearly') {
                            return 'Rp ' + (value / 1000000).toLocaleString('id-ID') + 'jt';
                        } else if (value >= 1000000) {
                            return 'Rp ' + (value / 1000).toLocaleString('id-ID') + 'k';
                        } else {
                            return 'Rp ' + value.toLocaleString('id-ID');
                        }
                    }
                },
                grid: { color: 'rgba(255,255,255,0.1)' }
            }
        }
    };

    // Penyesuaian untuk view tahunan
    if (viewType === 'yearly') {
        baseOptions.scales.y.min = 100000000;
    } else if (viewType === 'monthly') {
        baseOptions.scales.y.min = 10000000;
    } else if (viewType === 'weekly') {
        baseOptions.scales.y.min = 2000000;
    } else {
        baseOptions.scales.y.min = 200000;
    }

    return baseOptions;
}

// ==================== VIEW SWITCHER ====================

function setupViewSwitcher(chart) {
    const viewSwitcher = document.getElementById('viewSwitcher');
    
    if (!viewSwitcher) return;
    
    viewSwitcher.addEventListener('change', function() {
        const newView = this.value;
        
        // Update chart dengan view baru
        updateChartView(chart, newView);
        
        // Update filter tanggal berdasarkan view
        updateDateFilterForView(newView);
        
        // Update teks periode di welcome card
        updateWelcomeCardForView(newView);
    });
}

function updateChartView(chart, newView) {
    const newData = getChartData(newView);
    
    chart.data.labels = newData.labels;
    chart.data.datasets[0].data = newData.values;
    chart.data.datasets[0].pointRadius = newData.pointRadius;
    chart.options = getChartOptions(newView);
    
    chart.update();
}

function updateDateFilterForView(viewType) {
    const dateRangeSelect = document.getElementById('dateRange');
    
    switch(viewType) {
        case 'daily':
            dateRangeSelect.value = 'week';
            break;
        case 'weekly':
            dateRangeSelect.value = 'month';
            break;
        case 'monthly':
            dateRangeSelect.value = 'year';
            break;
        case 'yearly':
            dateRangeSelect.value = 'custom';
            break;
    }
    
    // Trigger change event untuk update filter
    dateRangeSelect.dispatchEvent(new Event('change'));
}

function updateWelcomeCardForView(viewType) {
    const welcomeTitle = document.querySelector('.welcome-text h2');
    const welcomeSubtitle = document.querySelector('.welcome-text p');
    
    if (!welcomeTitle || !welcomeSubtitle) return;
    
    switch(viewType) {
        case 'daily':
            welcomeTitle.textContent = 'Laporan Penjualan Harian';
            welcomeSubtitle.textContent = 'Minggu Ini';
            break;
        case 'weekly':
            welcomeTitle.textContent = 'Laporan Penjualan Mingguan';
            welcomeSubtitle.textContent = 'Bulan Ini';
            break;
        case 'monthly':
            welcomeTitle.textContent = 'Laporan Penjualan Bulanan';
            welcomeSubtitle.textContent = 'Tahun Ini';
            break;
        case 'yearly':
            welcomeTitle.textContent = 'Laporan Penjualan Tahunan';
            welcomeSubtitle.textContent = '5 Tahun Terakhir';
            break;
    }
}

// ==================== DATE FILTERS ====================

function initializeDateFilters(chart) {
    const dateRangeSelect = document.getElementById('dateRange');
    const startDateInput = document.getElementById('startDate');
    const endDateInput = document.getElementById('endDate');
    const filterBtn = document.getElementById('filterBtn');
    
    // Set default dates
    const today = new Date();
    const lastWeek = new Date();
    lastWeek.setDate(today.getDate() - 7);
    
    startDateInput.valueAsDate = lastWeek;
    endDateInput.valueAsDate = today;
    
    // Update options berdasarkan view
    updateDateRangeOptions();
    
    // Handle date range selection
    dateRangeSelect.addEventListener('change', function() {
        if (this.value === 'custom') {
            startDateInput.disabled = false;
            endDateInput.disabled = false;
        } else {
            startDateInput.disabled = true;
            endDateInput.disabled = true;
            
            const startDate = new Date();
            
            switch(this.value) {
                case 'today':
                    startDateInput.valueAsDate = today;
                    endDateInput.valueAsDate = today;
                    break;
                case 'week':
                    startDate.setDate(today.getDate() - 7);
                    startDateInput.valueAsDate = startDate;
                    endDateInput.valueAsDate = today;
                    break;
                case 'month':
                    startDate.setMonth(today.getMonth() - 1);
                    startDateInput.valueAsDate = startDate;
                    endDateInput.valueAsDate = today;
                    break;
                case 'quarter':
                    startDate.setMonth(today.getMonth() - 3);
                    startDateInput.valueAsDate = startDate;
                    endDateInput.valueAsDate = today;
                    break;
                case 'year':
                    startDate.setFullYear(today.getFullYear() - 1);
                    startDateInput.valueAsDate = startDate;
                    endDateInput.valueAsDate = today;
                    break;
            }
        }
    });
    
    // Filter button action
    filterBtn.addEventListener('click', function() {
        const startDate = startDateInput.value;
        const endDate = endDateInput.value;
        
        if (new Date(startDate) > new Date(endDate)) {
            showErrorToast('Tanggal mulai tidak boleh lebih besar dari tanggal akhir');
            return;
        }
        
        // Simulate API call with filter
        simulateDataRefresh(chart, startDate, endDate);
        
        // Update welcome card
        updateWelcomeCardDates(startDate, endDate);
    });
}

function updateDateRangeOptions() {
    const dateRangeSelect = document.getElementById('dateRange');
    
    // Clear existing options
    dateRangeSelect.innerHTML = '';
    
    // Add common options
    const options = [
        { value: 'today', text: 'Hari Ini' },
        { value: 'week', text: 'Minggu Ini' },
        { value: 'month', text: 'Bulan Ini' },
        { value: 'quarter', text: '3 Bulan Terakhir' },
        { value: 'year', text: 'Tahun Ini' },
        { value: 'custom', text: 'Custom' }
    ];
    
    // Add options to select
    options.forEach(option => {
        const optElement = document.createElement('option');
        optElement.value = option.value;
        optElement.textContent = option.text;
        dateRangeSelect.appendChild(optElement);
    });
    
    // Set default based on current view
    dateRangeSelect.value = 'week';
}

function updateWelcomeCardDates(startDate, endDate) {
    const welcomeSubtitle = document.querySelector('.welcome-text p');
    if (!welcomeSubtitle) return;
    
    const start = new Date(startDate).toLocaleDateString('id-ID', { 
        day: 'numeric', 
        month: 'long',
        year: startDate.includes('-01-') ? undefined : 'numeric'
    });
    
    const end = new Date(endDate).toLocaleDateString('id-ID', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
    });
    
    welcomeSubtitle.textContent = `Periode ${start} - ${end}`;
}

// ==================== EXPORT FUNCTION ====================

function setupExportButton(chart) {
    const exportBtn = document.querySelector('.welcome-card button.btn-outline-light');
    
    exportBtn.addEventListener('click', function() {
        // Export as PNG
        exportChartAsPNG(chart);
        
        // Export as CSV
        exportDataAsCSV(chart);
        
        showSuccessToast('Data berhasil diexport');
    });
}

function exportChartAsPNG(chart) {
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = chart.canvas.width;
    tempCanvas.height = chart.canvas.height;
    
    const tempCtx = tempCanvas.getContext('2d');
    tempCtx.fillStyle = 'white';
    tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
    tempCtx.drawImage(chart.canvas, 0, 0);
    
    const link = document.createElement('a');
    link.download = 'grafik-penjualan-tokomitra.png';
    link.href = tempCanvas.toDataURL('image/png');
    link.click();
}

function exportDataAsCSV(chart) {
    const labels = chart.data.labels;
    const data = chart.data.datasets[0].data;
    
    let csvContent = 'Periode,Penjualan (Rp)\n';
    labels.forEach((period, index) => {
        csvContent += `${period},${data[index]}\n`;
    });
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'data-penjualan-tokomitra.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// ==================== REFRESH FUNCTION ====================

function setupRefreshButton(chart) {
    const refreshBtn = document.getElementById('refreshBtn');
    
    refreshBtn.addEventListener('click', function() {
        const originalContent = refreshBtn.innerHTML;
        refreshBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Memuat...';
        refreshBtn.disabled = true;
        
        setTimeout(() => {
            // Get current filter values
            const startDate = document.getElementById('startDate').value;
            const endDate = document.getElementById('endDate').value;
            
            simulateDataRefresh(chart, startDate, endDate);
            refreshBtn.innerHTML = originalContent;
            refreshBtn.disabled = false;
            showSuccessToast('Data berhasil diperbarui');
        }, 1500);
    });
}

function simulateDataRefresh(chart, startDate, endDate) {
    console.log(`Memperbarui data dari ${startDate} sampai ${endDate}`);
    // In a real app, this would be an API call
    // For demo, we'll just randomize the data a bit
    const viewType = document.getElementById('viewSwitcher')?.value || 'daily';
    const newData = getChartData(viewType);
    
    // Add some randomness to simulate fresh data
    newData.values = newData.values.map(value => {
        const randomFactor = 0.9 + Math.random() * 0.2; // 0.9 - 1.1
        return Math.round(value * randomFactor);
    });
    
    chart.data.datasets[0].data = newData.values;
    chart.update();
}

// ==================== NOTIFICATION ====================

function showSuccessToast(message) {
    showToast(message, 'bg-success');
}

function showErrorToast(message) {
    showToast(message, 'bg-danger');
}

function showToast(message, bgClass) {
    const toastContainer = document.getElementById('toastContainer') || createToastContainer();
    
    const toast = document.createElement('div');
    toast.className = `toast show ${bgClass} text-white`;
    toast.role = 'alert';
    toast.innerHTML = `
        <div class="toast-body d-flex justify-content-between">
            <span>${message}</span>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
    `;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function createToastContainer() {
    const container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'position-fixed bottom-0 end-0 p-3';
    container.style.zIndex = '11';
    document.body.appendChild(container);
    return container;
}