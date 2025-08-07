
      // Variabel global
      let cart = [];
      let taxRate = 0.1; // Pajak 10%
      
      // Fungsi untuk menampilkan waktu saat ini
      function updateClock() {
        const now = new Date();
        const options = { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        };
        const dateTimeStr = now.toLocaleDateString('id-ID', options);
        document.getElementById('currentTime').textContent = dateTimeStr;
        
        if (document.getElementById('payment-time')) {
          document.getElementById('payment-time').textContent = dateTimeStr;
        }
      }
      
      // Panggil fungsi updateClock setiap detik
      setInterval(updateClock, 1000);
      updateClock(); // Panggil sekali saat pertama kali load
      
      // Fungsi untuk menambahkan produk ke keranjang
      function addToCart(name, price, image) {
        // Cek apakah produk sudah ada di keranjang
        const existingItem = cart.find(item => item.name === name);
        
        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          cart.push({
            name: name,
            price: price,
            quantity: 1,
            image: image
          });
        }
        
        updateCart();
      }
      
      // Fungsi untuk memperbarui tampilan keranjang
      function updateCart() {
        const cartItems = document.getElementById('cart-items');
        
        // Kosongkan keranjang
        cartItems.innerHTML = '';
        
        if (cart.length === 0) {
          cartItems.innerHTML = `
            <li class="list-group-item empty-cart">
              <i class="bi bi-cart-x" style="font-size: 2rem;"></i>
              <p class="mt-2">Keranjang belanja kosong</p>
            </li>
          `;
          return;
        }
        
        // Tampilkan item di keranjang
        cart.forEach((item, index) => {
          const itemTotal = item.price * item.quantity;
          const li = document.createElement('li');
          li.className = 'list-group-item d-flex justify-content-between align-items-center';
          li.innerHTML = `
            <div class="d-flex align-items-center gap-2">
              <img src="${item.image}" alt="${item.name}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px;">
              <div>
                <div class="fw-bold">${item.name}</div>
                <div class="small">Rp ${item.price.toLocaleString('id-ID')} x ${item.quantity}</div>
              </div>
            </div>
            <div class="d-flex align-items-center gap-2">
              <span class="fw-bold">Rp ${itemTotal.toLocaleString('id-ID')}</span>
              <button class="btn btn-outline-danger btn-sm" onclick="removeFromCart(${index})">
                <i class="bi bi-trash"></i>
              </button>
            </div>
          `;
          cartItems.appendChild(li);
        });
        
        // Hitung total
        calculateTotals();
      }
      
      // Fungsi untuk menghapus produk dari keranjang
      function removeFromCart(index) {
        if (confirm(`Hapus ${cart[index].name} dari keranjang?`)) {
          cart.splice(index, 1);
          updateCart();
        }
      }
      
      // Fungsi untuk menghitung total belanja
      function calculateTotals() {
        const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        const tax = subtotal * taxRate;
        const total = subtotal + tax;
        
        // Update tampilan di keranjang
        document.getElementById('subtotal').textContent = `Rp ${subtotal.toLocaleString('id-ID')}`;
        document.getElementById('pajak').textContent = `Rp ${tax.toLocaleString('id-ID')}`;
        document.getElementById('total').textContent = `Rp ${total.toLocaleString('id-ID')}`;
        
        // Update tampilan di pembayaran (jika ada)
        if (document.getElementById('payment-subtotal')) {
          document.getElementById('payment-subtotal').textContent = `Rp ${subtotal.toLocaleString('id-ID')}`;
          document.getElementById('payment-tax').textContent = `Rp ${tax.toLocaleString('id-ID')}`;
          document.getElementById('payment-total').textContent = `Rp ${total.toLocaleString('id-ID')}`;
          
          // Hitung kembalian jika metode tunai
          if (document.getElementById('payment-method').value === 'cash') {
            calculateChange();
          }
        }
      }
      
      // Fungsi untuk beralih ke tampilan pembayaran
      function goToPayment() {
        if (cart.length === 0) {
          alert('Keranjang belanja kosong. Silakan tambahkan produk terlebih dahulu.');
          return;
        }
        
        document.getElementById('sales-view').style.display = 'none';
        document.getElementById('payment-view').style.display = 'block';
        
        // Update tampilan order items
        const orderItems = document.getElementById('order-items');
        orderItems.innerHTML = '';
        
        cart.forEach(item => {
          const itemTotal = item.price * item.quantity;
          const div = document.createElement('div');
          div.className = 'payment-item d-flex justify-content-between align-items-center mb-2';
          div.innerHTML = `
            <div class="d-flex align-items-center gap-2">
              <img src="${item.image}" alt="${item.name}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px;">
              <div>
                <div>${item.name}</div>
                <div class="small">Rp ${item.price.toLocaleString('id-ID')} x ${item.quantity}</div>
              </div>
            </div>
            <div class="fw-bold">Rp ${itemTotal.toLocaleString('id-ID')}</div>
          `;
          orderItems.appendChild(div);
        });
        
        // Hitung total
        calculateTotals();
      }
      
      // Fungsi untuk kembali ke tampilan penjualan
      function backToSales() {
        document.getElementById('payment-view').style.display = 'none';
        document.getElementById('sales-view').style.display = 'block';
      }
      
      // Fungsi untuk menangani perubahan metode pembayaran
      function setupPaymentMethodChange() {
        document.getElementById('payment-method').addEventListener('change', function() {
          const method = this.value;
          
          // Sembunyikan semua section pembayaran
          document.getElementById('cash-payment').style.display = 'none';
          document.getElementById('transfer-payment').style.display = 'none';
          document.getElementById('qris-payment').style.display = 'none';
          
          // Tampilkan section yang dipilih
          if (method === 'cash') {
            document.getElementById('cash-payment').style.display = 'block';
          } else if (method === 'transfer') {
            document.getElementById('transfer-payment').style.display = 'block';
          } else if (method === 'qris') {
            document.getElementById('qris-payment').style.display = 'block';
          }
        });
      }
      
      // Fungsi untuk menghitung kembalian
      function calculateChange() {
        const total = parseFloat(document.getElementById('payment-total').textContent.replace(/[^\d]/g, ''));
        const received = parseFloat(document.getElementById('cash-received').value) || 0;
        const change = received - total;
        
        if (change >= 0) {
          document.getElementById('change-amount').textContent = `Rp ${change.toLocaleString('id-ID')}`;
        } else {
          document.getElementById('change-amount').textContent = `Rp 0`;
        }
      }
      
      // Fungsi untuk memproses pembayaran
      function processPayment() {
        const method = document.getElementById('payment-method').value;
        const total = parseFloat(document.getElementById('payment-total').textContent.replace(/[^\d]/g, ''));
        
        // Validasi berdasarkan metode pembayaran
        if (method === 'cash') {
          const received = parseFloat(document.getElementById('cash-received').value) || 0;
          if (received < total) {
            alert('Uang yang diterima kurang dari total pembayaran');
            return;
          }
        } else if (method === 'transfer') {
          const bankName = document.getElementById('bank-name').value;
          const accountNumber = document.getElementById('account-number').value;
          
          if (!bankName || !accountNumber) {
            alert('Harap isi detail transfer bank dengan lengkap');
            return;
          }
        }
        
        // Tampilkan SweetAlert konfirmasi
        Swal.fire({
          title: 'Pembayaran Berhasil!',
          html: `
            <div class="text-start">
              <p>Total Pembayaran: <strong>Rp ${total.toLocaleString('id-ID')}</strong></p>
              <p>Metode: <strong>${getPaymentMethodName(method)}</strong></p>
              ${method === 'cash' ? `<p>Kembalian: <strong>Rp ${(parseFloat(document.getElementById('cash-received').value) - total).toLocaleString('id-ID')}</strong></p>` : ''}
            </div>
          `,
          icon: 'success',
          showCancelButton: true,
          confirmButtonText: 'Cetak Struk',
          cancelButtonText: 'Tutup',
          customClass: {
            confirmButton: 'btn btn-success me-2',
            cancelButton: 'btn btn-secondary'
          },
          buttonsStyling: false
        }).then((result) => {
          if (result.isConfirmed) {
            // Cetak struk jika dikonfirmasi
            printReceipt();
          }
          
          // Reset semua data
          cart = [];
          updateCart();
          backToSales();
          
          // Reset form pembayaran
          document.getElementById('cash-received').value = '';
        });
      }

      // Fungsi untuk mendapatkan nama metode pembayaran
      function getPaymentMethodName(method) {
        switch(method) {
          case 'cash': return 'Tunai';
          case 'transfer': return 'Transfer Bank';
          case 'qris': return 'QRIS';
          default: return method;
        }
      }
      

    //   Fungsi untuk mencetak struk
  function formatRupiah(number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(number);
}

function generateTransactionNumber() {
  const now = new Date();
  return 'TRX' + now.getTime(); // TRX1690000000000
}

function printReceipt() {
  const receiptDate = new Date().toLocaleString('id-ID');
  const transactionNumber = generateTransactionNumber();
  

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const tax = subtotal * taxRate;
  const total = subtotal + tax;
  const paymentMethod = document.getElementById('payment-method').value;
  const paymentReceived = paymentMethod === 'cash'
    ? parseFloat(document.getElementById('cash-received').value) || 0
    : total;
  const change = paymentReceived - total;

  // Isi header
  document.getElementById('receipt-date').textContent = receiptDate;
  document.getElementById('receipt-number').textContent = transactionNumber;

  // Isi item
  const receiptItems = document.getElementById('receipt-items');
  receiptItems.innerHTML = '';

  cart.forEach(item => {
    const itemRow = document.createElement('div');
    itemRow.className = 'd-flex justify-content-between small';
    itemRow.innerHTML = `
      <div>${item.name} (${item.quantity} x ${formatRupiah(item.price)})</div>
      <div>${formatRupiah(item.price * item.quantity)}</div>
    `;
    receiptItems.appendChild(itemRow);
  });

  // Isi ringkasan
  document.getElementById('receipt-subtotal').textContent = formatRupiah(subtotal);
  document.getElementById('receipt-tax').textContent = formatRupiah(tax);
  document.getElementById('receipt-total').textContent = formatRupiah(total);
  document.getElementById('receipt-payment').textContent = formatRupiah(paymentReceived);
  document.getElementById('receipt-change').textContent = formatRupiah(change >= 0 ? change : 0);

  // Cetak struk
  const strukHTML = document.getElementById('receipt-print').innerHTML;
  const win = window.open('', '', 'width=400,height=600');
   win.document.write(`
    <html>
      <head>
        <title>Struk Pembelian</title>
        <style>
          body {
            font-family: 'Courier New', monospace;
            font-size: 12px;
            padding: 10px;
            max-width: 280px;
            margin: auto;
            background: #fff;
          }
          .text-center {
            text-align: center;
          }
          .small {
            font-size: 11px;
          }
          .d-flex {
            display: flex;
          }
          .justify-content-between {
            justify-content: space-between;
          }
          .fw-bold {
            font-weight: bold;
          }
          .section-title {
            margin-top: 8px;
            margin-bottom: 4px;
            font-weight: bold;
            border-top: 1px dashed #000;
            border-bottom: 1px dashed #000;
            padding: 4px 0;
          }
          .mt-2 {
            margin-top: 8px;
          }
          hr {
            border: none;
            border-top: 1px dashed #000;
            margin: 4px 0;
          }
        </style>
      </head>
      <body onload="window.print(); setTimeout(() => window.close(), 500)">
        ${strukHTML}
      </body>
    </html>
  `);

  win.document.close();
}

      
      // Inisialisasi saat halaman dimuat
      document.addEventListener('DOMContentLoaded', function() {
        // Setup event listeners
        document.getElementById('btnCheckout').addEventListener('click', goToPayment);
        document.getElementById('btn-process-payment').addEventListener('click', processPayment);
        document.getElementById('cash-received').addEventListener('input', calculateChange);
        
        setupPaymentMethodChange();
      });
   