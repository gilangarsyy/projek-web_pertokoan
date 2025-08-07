// Data pembayaran
let currentOrder = null;
let selectedPaymentMethod = 'cash';
let selectedDigitalType = null;

// Fungsi untuk memformat angka ke format rupiah
function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(angka);
}

// Fungsi untuk memuat data pesanan dari localStorage
function loadOrderData() {
    const orderData = localStorage.getItem('currentOrder');
    if (!orderData) {
        showToast('Tidak ada data pesanan. Silakan kembali ke halaman penjualan.', 'warning');
        setTimeout(() => {
            window.location.href = 'penjualan.html';
        }, 2000);
        return;
    }
    
    currentOrder = JSON.parse(orderData);
    displayOrderItems();
    displayOrderSummary();
}

// Fungsi untuk menampilkan item pesanan dengan gambar
function displayOrderItems() {
    const orderItemsContainer = document.getElementById('order-items');
    if (!orderItemsContainer || !currentOrder) return;
    
    orderItemsContainer.innerHTML = '';
    
    // Buat container untuk produk
    const productsContainer = document.createElement('div');
    productsContainer.className = 'row row-cols-1 row-cols-md-2 g-3';
    
    currentOrder.items.forEach(item => {
        const productCol = document.createElement('div');
        productCol.className = 'col';
        productCol.innerHTML = `
            <div class="card h-100 product-card">
                <div class="row g-0 h-100">
                    <div class="col-md-4">
                        <img src="${getProductImage(item)}" 
                             class="img-fluid rounded-start h-100 object-fit-cover" 
                             alt="${item.nama}"
                             onerror="this.src='img/default-product.jpg'">
                    </div>
                    <div class="col-md-8">
                        <div class="card-body">
                            <h5 class="card-title">${item.nama}</h5>
                            <div class="card-text">
                                <p class="mb-1">Harga: ${formatRupiah(item.harga)}</p>
                                <p class="mb-1">Qty: ${item.jumlah}</p>
                                <p class="fw-bold">Total: ${formatRupiah(item.totalHarga)}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        productsContainer.appendChild(productCol);
    });
    
    orderItemsContainer.appendChild(productsContainer);
}

// Fungsi untuk mendapatkan gambar produk
function getProductImage(item) {
    // Jika item memiliki properti gambar, gunakan itu
    if (item.gambar) {
        return item.gambar;
    }
    
    // Jika tidak, coba cari berdasarkan nama produk
    const productImages = {
        'SaoaABC': 'img/produk1.jpg',
        'IndoMilk': 'img/produk2.jpg',
        'Bimoli': 'img/produk3.jpg',
        'Doritos': 'img/produk4.jpg'
    };
    
    return productImages[item.nama] || 'img/default-product.jpg';
}

// Fungsi untuk menampilkan ringkasan pesanan
function displayOrderSummary() {
    if (!currentOrder) return;
    
    const subtotalElement = document.getElementById('order-subtotal');
    const taxElement = document.getElementById('order-tax');
    const totalElement = document.getElementById('order-total');
    
    if (subtotalElement) subtotalElement.textContent = formatRupiah(currentOrder.subtotal);
    if (taxElement) taxElement.textContent = formatRupiah(currentOrder.pajak);
    if (totalElement) totalElement.textContent = formatRupiah(currentOrder.total);
    
    // Update perhitungan kembalian jika metode cash
    if (selectedPaymentMethod === 'cash') {
        calculateChange();
    }
}

// Fungsi untuk menghitung kembalian
function calculateChange() {
    if (selectedPaymentMethod !== 'cash' || !currentOrder) return;
    
    const cashAmountInput = document.getElementById('cashAmount');
    const changeAmountElement = document.getElementById('change-amount');
    
    if (!cashAmountInput || !changeAmountElement) return;
    
    const cashAmount = parseFloat(cashAmountInput.value) || 0;
    const change = cashAmount - currentOrder.total;
    
    if (change >= 0) {
        changeAmountElement.textContent = formatRupiah(change);
        changeAmountElement.className = 'fw-bold text-success';
    } else {
        changeAmountElement.textContent = `Kurang ${formatRupiah(Math.abs(change))}`;
        changeAmountElement.className = 'fw-bold text-danger';
    }
    
    updateProcessButton();
}

// Fungsi untuk update tombol proses pembayaran
function updateProcessButton() {
    const processBtn = document.getElementById('processPayment');
    if (!processBtn || !currentOrder) return;
    
    let canProcess = false;
    let buttonText = 'Proses Pembayaran';
    let buttonIcon = '<i class="bi bi-check-circle me-2"></i>';
    
    switch (selectedPaymentMethod) {
        case 'cash':
            const cashAmount = parseFloat(document.getElementById('cashAmount')?.value) || 0;
            canProcess = cashAmount >= currentOrder.total;
            if (!canProcess) {
                buttonText = cashAmount > 0 ? 'Uang Tidak Mencukupi' : 'Masukkan Jumlah Uang';
                buttonIcon = '<i class="bi bi-exclamation-circle me-2"></i>';
            }
            break;
        case 'digital':
            canProcess = selectedDigitalType !== null;
            if (!canProcess) {
                buttonText = 'Pilih Metode Digital';
                buttonIcon = '<i class="bi bi-exclamation-circle me-2"></i>';
            }
            break;
        case 'card':
            canProcess = true;
            break;
    }
    
    processBtn.disabled = !canProcess;
    processBtn.innerHTML = buttonIcon + buttonText;
}

// Fungsi untuk menangani perubahan metode pembayaran
function handlePaymentMethodChange() {
    const paymentMethods = document.querySelectorAll('.payment-method');
    const radioButtons = document.querySelectorAll('input[name="paymentMethod"]');
    
    radioButtons.forEach(radio => {
        radio.addEventListener('change', function() {
            selectedPaymentMethod = this.value;
            selectedDigitalType = null; // Reset pilihan digital
            
            // Update tampilan metode pembayaran
            paymentMethods.forEach(method => {
                method.classList.toggle('active', method.dataset.method === selectedPaymentMethod);
                const details = method.querySelector('.method-details');
                if (details) {
                    details.style.display = method.dataset.method === selectedPaymentMethod ? 'block' : 'none';
                }
            });
            
            // Reset tombol digital
            document.querySelectorAll('.digital-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            updateProcessButton();
        });
    });
}

// Fungsi untuk menangani pilihan digital payment
function handleDigitalPaymentSelection() {
    document.querySelectorAll('.digital-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // Nonaktifkan semua tombol digital lainnya
            document.querySelectorAll('.digital-btn').forEach(b => b.classList.remove('active'));
            // Aktifkan tombol ini
            this.classList.add('active');
            selectedDigitalType = this.dataset.type;
            
            updateProcessButton();
        });
    });
}

// Fungsi untuk memproses pembayaran
function processPayment() {
    if (!currentOrder || !currentOrder.items.length) {
        showToast('Tidak ada item dalam pesanan!', 'warning');
        return;
    }
    
    const processBtn = document.getElementById('processPayment');
    if (processBtn.disabled) return;
    
    // Tampilkan loading
    const originalContent = processBtn.innerHTML;
    processBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Memproses...';
    processBtn.disabled = true;
    
    // Simulasi proses pembayaran (2 detik)
    setTimeout(() => {
        // Buat data transaksi
        const transactionData = {
            id: 'TRX-' + Date.now(),
            date: new Date().toISOString(),
            items: currentOrder.items,
            subtotal: currentOrder.subtotal,
            tax: currentOrder.pajak,
            total: currentOrder.total,
            paymentMethod: selectedPaymentMethod,
            paymentDetails: getPaymentDetails(),
            cashReceived: selectedPaymentMethod === 'cash' ? parseFloat(document.getElementById('cashAmount')?.value) || 0 : null,
            change: selectedPaymentMethod === 'cash' ? (parseFloat(document.getElementById('cashAmount')?.value) || 0) - currentOrder.total : null
        };
        
        // Simpan ke riwayat transaksi
        saveTransaction(transactionData);
        
        // Tampilkan notifikasi sukses
        showPaymentSuccess(transactionData);
        
        // Reset tombol
        processBtn.innerHTML = originalContent;
    }, 2000);
}

// Fungsi untuk mendapatkan detail pembayaran
function getPaymentDetails() {
    switch (selectedPaymentMethod) {
        case 'cash':
            return {
                type: 'cash',
                amount: parseFloat(document.getElementById('cashAmount')?.value) || 0
            };
        case 'digital':
            return {
                type: 'digital',
                method: selectedDigitalType,
                amount: currentOrder.total
            };
        case 'card':
            return {
                type: 'card',
                amount: currentOrder.total
            };
        default:
            return {};
    }
}

// Fungsi untuk menyimpan transaksi
function saveTransaction(transaction) {
    let transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
    transactions.push(transaction);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    
    // Hapus pesanan saat ini
    localStorage.removeItem('currentOrder');
}

// Fungsi untuk menampilkan notifikasi sukses pembayaran
function showPaymentSuccess(transaction) {
    const modalHTML = `
        <div class="modal fade" id="paymentSuccessModal" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header bg-success text-white">
                        <h5 class="modal-title">
                            <i class="bi bi-check-circle-fill me-2"></i>Pembayaran Berhasil
                        </h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <div class="text-center mb-4">
                            <i class="bi bi-check-circle text-success" style="font-size: 4rem;"></i>
                            <h4 class="mt-3">Transaksi Selesai</h4>
                            <p class="text-muted">ID: ${transaction.id}</p>
                        </div>
                        
                        <div class="transaction-details">
                            <div class="d-flex justify-content-between mb-2">
                                <span>Total Pembayaran:</span>
                                <span class="fw-bold">${formatRupiah(transaction.total)}</span>
                            </div>
                            <div class="d-flex justify-content-between mb-2">
                                <span>Metode Pembayaran:</span>
                                <span>${getPaymentMethodDisplay(transaction.paymentMethod, transaction.paymentDetails?.type)}</span>
                            </div>
                            ${transaction.paymentMethod === 'cash' ? `
                            <div class="d-flex justify-content-between mb-2">
                                <span>Uang Diterima:</span>
                                <span>${formatRupiah(transaction.cashReceived)}</span>
                            </div>
                            <div class="d-flex justify-content-between mb-3">
                                <span>Kembalian:</span>
                                <span class="text-success fw-bold">${formatRupiah(transaction.change)}</span>
                            </div>
                            ` : ''}
                        </div>
                        
                        <div class="d-grid gap-2 mt-4">
                            <button class="btn btn-outline-primary" onclick="printReceipt('${transaction.id}')">
                                <i class="bi bi-printer me-2"></i>Cetak Struk
                            </button>
                            <button class="btn btn-success" onclick="goBackToSales()">
                                <i class="bi bi-cart-plus me-2"></i>Transaksi Baru
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Tambahkan modal ke body
    const modalContainer = document.createElement('div');
    modalContainer.innerHTML = modalHTML;
    document.body.appendChild(modalContainer);
    
    // Tampilkan modal
    const modal = new bootstrap.Modal(document.getElementById('paymentSuccessModal'));
    modal.show();
    
    // Hapus modal setelah ditutup
    document.getElementById('paymentSuccessModal').addEventListener('hidden.bs.modal', () => {
        modalContainer.remove();
    });
}

// Fungsi untuk mendapatkan tampilan metode pembayaran
function getPaymentMethodDisplay(method, detail) {
    switch (method) {
        case 'cash':
            return 'Tunai';
        case 'digital':
            switch (detail) {
                case 'qris': return 'QRIS';
                case 'gopay': return 'GoPay';
                case 'ovo': return 'OVO';
                case 'dana': return 'DANA';
                default: return 'Pembayaran Digital';
            }
        case 'card':
            return 'Kartu Kredit/Debit';
        default:
            return 'Metode Lain';
    }
}

// Fungsi untuk mencetak struk
function printReceipt(transactionId) {
    const transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
    const transaction = transactions.find(t => t.id === transactionId);
    
    if (!transaction) {
        showToast('Transaksi tidak ditemukan!', 'warning');
        return;
    }
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Struk Pembayaran - ${transaction.id}</title>
            <style>
                body { font-family: Arial, sans-serif; font-size: 12px; width: 80mm; margin: 0; padding: 10px; }
                .header { text-align: center; margin-bottom: 10px; }
                .divider { border-top: 1px dashed #000; margin: 10px 0; }
                .text-right { text-align: right; }
                .text-center { text-align: center; }
                .bold { font-weight: bold; }
                .item { margin-bottom: 5px; }
                .footer { margin-top: 15px; text-align: center; font-size: 10px; }
            </style>
        </head>
        <body>
            <div class="header">
                <h3>TOKO KITA</h3>
                <p>Jl. Contoh No. 123, Kota</p>
                <p>Telp: 08123456789</p>
            </div>
            
            <div class="divider"></div>
            
            <p><span class="bold">ID Transaksi:</span> ${transaction.id}</p>
            <p><span class="bold">Tanggal:</span> ${new Date(transaction.date).toLocaleString('id-ID')}</p>
            <p><span class="bold">Kasir:</span> Admin</p>
            
            <div class="divider"></div>
            
            <h4 class="text-center">Daftar Belanja</h4>
            
            ${transaction.items.map(item => `
                <div class="item">
                    <p class="bold">${item.nama}</p>
                    <p>${item.jumlah} x ${formatRupiah(item.harga)} = ${formatRupiah(item.totalHarga)}</p>
                </div>
            `).join('')}
            
            <div class="divider"></div>
            
            <p class="text-right"><span class="bold">Subtotal:</span> ${formatRupiah(transaction.subtotal)}</p>
            <p class="text-right"><span class="bold">Pajak (10%):</span> ${formatRupiah(transaction.tax)}</p>
            <p class="text-right bold">Total: ${formatRupiah(transaction.total)}</p>
            
            <div class="divider"></div>
            
            <p><span class="bold">Pembayaran:</span> ${getPaymentMethodDisplay(transaction.paymentMethod, transaction.paymentDetails?.type)}</p>
            ${transaction.paymentMethod === 'cash' ? `
                <p><span class="bold">Tunai:</span> ${formatRupiah(transaction.cashReceived)}</p>
                <p><span class="bold">Kembali:</span> ${formatRupiah(transaction.change)}</p>
            ` : ''}
            
            <div class="divider"></div>
            
            <div class="footer">
                <p>Terima kasih telah berbelanja</p>
                <p>Barang yang sudah dibeli tidak dapat ditukar atau dikembalikan</p>
            </div>
            
            <script>
                window.onload = function() {
                    setTimeout(function() {
                        window.print();
                        window.close();
                    }, 200);
                };
            </script>
        </body>
        </html>
    `);
    printWindow.document.close();
}

// Fungsi untuk kembali ke halaman penjualan
function goBackToSales() {
    localStorage.removeItem('currentOrder');
    window.location.href = 'penjualan.html';
}

// Fungsi untuk menampilkan toast notification
function showToast(message, type = 'success') {
    const toastContainer = document.getElementById('toast-container') || createToastContainer();
    
    const toast = document.createElement('div');
    toast.className = `toast show align-items-center text-white bg-${type} border-0`;
    toast.role = 'alert';
    toast.setAttribute('aria-live', 'assertive');
    toast.setAttribute('aria-atomic', 'true');
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
    `;
    
    toastContainer.appendChild(toast);
    
    // Auto hide setelah 3 detik
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Fungsi untuk membuat toast container
function createToastContainer() {
    const container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'position-fixed top-0 end-0 p-3';
    container.style.zIndex = '9999';
    document.body.appendChild(container);
    return container;
}

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    // Load data pesanan
    loadOrderData();
    
    // Setup event listeners
    handlePaymentMethodChange();
    handleDigitalPaymentSelection();
    
    // Event listener untuk input cash amount
    const cashInput = document.getElementById('cashAmount');
    if (cashInput) {
        cashInput.addEventListener('input', calculateChange);
        cashInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                processPayment();
            }
        });
    }
    
    // Event listener untuk tombol proses pembayaran
    const processBtn = document.getElementById('processPayment');
    if (processBtn) {
        processBtn.addEventListener('click', processPayment);
    }
});

// Export fungsi ke window untuk akses global
window.printReceipt = printReceipt;
window.goBackToSales = goBackToSales;