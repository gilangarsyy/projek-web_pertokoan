
      document.addEventListener('DOMContentLoaded', function() {
        // Data produk contoh
        let produkData = [
          { id: 1, nama: "Bimoli 1L", sku: "BMOL100", kategori: "Minyak Goreng", harga: 25000, display: 8, displayMax: 10, gudang: 45, gudangMax: 100, supplier: "indofood" },
          { id: 2, nama: "Tropical 2L", sku: "TROP200", kategori: "Minyak Goreng", harga: 45000, display: 5, displayMax: 10, gudang: 12, gudangMax: 100, supplier: "wings" },
          { id: 3, nama: "Sunco 1L", sku: "SUNC100", kategori: "Minyak Goreng", harga: 23000, display: 0, displayMax: 10, gudang: 0, gudangMax: 100, supplier: "indofood" },
          { id: 4, nama: "Kunci Mas 1L", sku: "KUNC100", kategori: "Minyak Goreng", harga: 22000, display: 6, displayMax: 10, gudang: 30, gudangMax: 100, supplier: "wings" },
          { id: 5, nama: "Indomilk Full Cream 545g", sku: "INDF545", kategori: "Susu Kental", harga: 15000, display: 4, displayMax: 10, gudang: 20, gudangMax: 50, supplier: "indofood" },
          { id: 6, nama: "SKM Nestlé Carnation 495g", sku: "NEST495", kategori: "Susu Kental", harga: 16000, display: 0, displayMax: 10, gudang: 0, gudangMax: 50, supplier: "nestle" },
          { id: 7, nama: "Frisian Flag SKM Gold 495g", sku: "FRIS495", kategori: "Susu Kental", harga: 15500, display: 3, displayMax: 10, gudang: 15, gudangMax: 50, supplier: "frisian" },
          { id: 8, nama: "Indomilk Coklat 545g", sku: "INDC545", kategori: "Susu Kental", harga: 16000, display: 5, displayMax: 10, gudang: 25, gudangMax: 50, supplier: "indofood" },
          { id: 9, nama: "LeMineral 600ml", sku: "LEMI600", kategori: "Air Mineral", harga: 5000, display: 10, displayMax: 10, gudang: 120, gudangMax: 200, supplier: "unilever" },
          { id: 10, nama: "Aqua Botol 600ml", sku: "AQUA600", kategori: "Air Mineral", harga: 6000, display: 8, displayMax: 10, gudang: 80, gudangMax: 100, supplier: "unilever" },
          { id: 11, nama: "Mizone Lychee 500ml", sku: "MIZO500", kategori: "Isotonik", harga: 8000, display: 0, displayMax: 10, gudang: 0, gudangMax: 80, supplier: "unilever" },
          { id: 12, nama: "Lifebuoy Body Wash", sku: "LIFB250", kategori: "Sabun Cair", harga: 35000, display: 6, displayMax: 10, gudang: 65, gudangMax: 100, supplier: "unilever" },
          { id: 13, nama: "Doritos Keju", sku: "DORI150", kategori: "Snack", harga: 12000, display: 5, displayMax: 10, gudang: 50, gudangMax: 100, supplier: "heinz" },
          { id: 14, nama: "Beras Ramos 5kg", sku: "BERA500", kategori: "Beras", harga: 75000, display: 4, displayMax: 10, gudang: 120, gudangMax: 150, supplier: "indofood" },
          { id: 15, nama: "Saus ABC 340ml", sku: "SAUS340", kategori: "Bumbu", harga: 18000, display: 9, displayMax: 10, gudang: 95, gudangMax: 120, supplier: "heinz" }
        ];

        // Inisialisasi tooltip Bootstrap
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function (tooltipTriggerEl) {
          return new bootstrap.Tooltip(tooltipTriggerEl);
        });

        // Variabel untuk menyimpan filter aktif
        let activeFilter = 'all';
        let searchKeyword = '';

        // Fungsi untuk menampilkan notifikasi stok rendah
        function showLowStockAlert() {
          
          
          // Update statistik
          document.getElementById('stokRendahDisplay').textContent = lowStockItems.length;
          document.getElementById('stokRendahGudang').textContent = produkData.filter(p => p.gudang < p.gudangMax * 0.3).length;
        }

        // Fungsi untuk memformat harga ke format Rupiah
        function formatRupiah(angka) {
          return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(angka).replace(',00', '');
        }

        // Fungsi untuk mendapatkan nama supplier berdasarkan kode
        function getSupplierName(code) {
          const suppliers = {
            'indofood': 'Indofood',
            'wings': 'Wings',
            'unilever': 'Unilever',
            'heinz': 'Heinz ABC',
            'nestle': 'Nestlé',
            'frisian': 'Frisian Flag'
          };
          return suppliers[code] || 'Unknown';
        }

        // Fungsi untuk mendapatkan status stok berdasarkan jumlah
        function getStockStatus(current, max) {
          if (current === 0) return 'Habis';
          if (current < max * 0.3) return 'Rendah';
          if (current < max * 0.7) return 'Cukup';
          return 'Penuh';
        }

        // Fungsi untuk memfilter produk berdasarkan kriteria aktif dan pencarian
        function getFilteredProducts() {
          return produkData.filter(produk => {
            // Filter berdasarkan kriteria aktif
            let matchesFilter = true;
            switch(activeFilter) {
              case 'display':
                matchesFilter = produk.display > 0;
                break;
              case 'gudang':
                matchesFilter = produk.gudang > 0;
                break;
              case 'low':
                const status = getStockStatus(produk.display, produk.displayMax);
                matchesFilter = status.includes('Rendah') || status.includes('Habis');
                break;
              case 'all':
              default:
                matchesFilter = true;
            }
            
            // Filter berdasarkan pencarian
            const matchesSearch = searchKeyword === '' || 
              produk.nama.toLowerCase().includes(searchKeyword) || 
              produk.sku.toLowerCase().includes(searchKeyword);
            
            return matchesFilter && matchesSearch;
          });
        }

        // Fungsi untuk mengisi tabel produk dengan data yang sudah difilter
        function populateProductTable() {
          const tbody = document.querySelector('#produkTable tbody');
          tbody.innerHTML = '';
          
          const filteredProducts = getFilteredProducts();
          
          filteredProducts.forEach(produk => {
            const status = getStockStatus(produk.display, produk.displayMax);
            const statusClass = status === 'Habis' || status === 'Rendah' ? 'badge-low' : 'badge-display';
            
            const row = document.createElement('tr');
            row.innerHTML = `
              <td>${produk.id}</td>
              <td>${produk.nama}</td>
              <td>${produk.sku}</td>
              <td>${produk.kategori}</td>
              <td>${formatRupiah(produk.harga)}</td>
              <td><span class="badge badge-display">${produk.display}/${produk.displayMax}</span></td>
              <td><span class="badge badge-gudang">${produk.gudang}/${produk.gudangMax}</span></td>
              <td><span class="badge ${statusClass}">Display ${status}</span></td>
              <td>
                <button class="btn btn-sm btn-outline-warning me-1 edit-btn">
                  <i class="bi bi-pencil-square"></i>
                </button>
                <button class="btn btn-sm btn-outline-info me-1 restock-btn" ${produk.gudang === 0 ? 'disabled' : ''}>
                  <i class="bi bi-box-arrow-in-down"></i>
                </button>
                <button class="btn btn-sm btn-outline-primary order-btn">
                  <i class="bi bi-truck"></i>
                </button>
              </td>
            `;
            
            tbody.appendChild(row);
          });
          
          // Update total produk
          document.getElementById('totalProduk').textContent = produkData.length;
        }

        // Fungsi untuk mencari produk
        function searchProduk() {
          searchKeyword = document.getElementById('searchInput').value.toLowerCase();
          populateProductTable();
        }

        // Fungsi untuk membuka modal edit produk
        function openEditModal(produkId) {
          const produk = produkData.find(p => p.id === produkId);
          if (!produk) return;
          
          document.getElementById('editProdukId').value = produk.id;
          document.getElementById('editNamaProduk').value = produk.nama;
          document.getElementById('editSkuProduk').value = produk.sku;
          document.getElementById('editKategoriProduk').value = produk.kategori;
          document.getElementById('editHargaProduk').value = produk.harga;
          document.getElementById('editDisplayMax').value = produk.displayMax;
          
          const modal = new bootstrap.Modal(document.getElementById('editProdukModal'));
          modal.show();
        }

        // Fungsi untuk membuka modal restock
        function openRestockModal(produkId) {
          const produk = produkData.find(p => p.id === produkId);
          if (!produk) return;
          
          document.getElementById('restockProdukId').value = produk.id;
          document.getElementById('restockNamaProduk').value = produk.nama;
          document.getElementById('restockDisplayCurrent').value = produk.display;
          document.getElementById('restockGudangCurrent').value = produk.gudang;
          document.getElementById('restockMaxQty').textContent = produk.gudang;
          document.getElementById('restockQty').max = produk.gudang;
          document.getElementById('restockQty').value = '';
          
          const modal = new bootstrap.Modal(document.getElementById('restockModal'));
          modal.show();
        }

        // Fungsi untuk membuka modal pesan ke supplier
        function openOrderModal(produkId) {
          const produk = produkData.find(p => p.id === produkId);
          if (!produk) return;
          
          document.getElementById('orderProdukId').value = produk.id;
          document.getElementById('orderNamaProduk').value = produk.nama;
          document.getElementById('orderSupplier').value = getSupplierName(produk.supplier);
          document.getElementById('orderCurrentStock').value = produk.gudang;
          document.getElementById('orderQty').value = '';
          document.getElementById('orderNotes').value = '';
          
          const modal = new bootstrap.Modal(document.getElementById('orderSupplierModal'));
          modal.show();
        }

        // Event listener untuk tombol filter
        document.querySelectorAll('.filter-btn').forEach(btn => {
          btn.addEventListener('click', function() {
            // Hapus class active dari semua tombol filter
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            // Tambahkan class active ke tombol yang diklik
            this.classList.add('active');
            // Set filter aktif
            activeFilter = this.dataset.filter;
            // Perbarui tabel
            populateProductTable();
          });
        });

        // Event listener untuk tombol pencarian
        document.getElementById('searchButton').addEventListener('click', searchProduk);

        // Event listener untuk input pencarian (bisa juga dengan enter)
        document.getElementById('searchInput').addEventListener('keyup', function(e) {
          if (e.key === 'Enter') {
            searchProduk();
          }
        });

        // Event delegation untuk tombol aksi
        document.querySelector('#produkTable tbody').addEventListener('click', function(e) {
          const row = e.target.closest('tr');
          if (!row) return;
          
          const produkId = parseInt(row.querySelector('td:first-child').textContent);
          
          if (e.target.closest('.edit-btn')) {
            openEditModal(produkId);
          } else if (e.target.closest('.restock-btn')) {
            openRestockModal(produkId);
          } else if (e.target.closest('.order-btn')) {
            openOrderModal(produkId);
          }
        });

        // Event listener untuk konfirmasi restock
        document.getElementById('confirmRestock').addEventListener('click', function() {
          const produkId = parseInt(document.getElementById('restockProdukId').value);
          const qty = parseInt(document.getElementById('restockQty').value);
          const maxQty = parseInt(document.getElementById('restockMaxQty').textContent);
          
          if (!qty || qty <= 0) {
            alert('Masukkan jumlah yang valid');
            return;
          }
          
          if (qty > maxQty) {
            alert(`Jumlah tidak boleh melebihi stok gudang (${maxQty})`);
            return;
          }
          
          // Dalam aplikasi nyata, ini akan mengirim request ke server
          const produkIndex = produkData.findIndex(p => p.id === produkId);
          if (produkIndex !== -1) {
            produkData[produkIndex].display += qty;
            produkData[produkIndex].gudang -= qty;
            
            // Update tampilan tabel
            populateProductTable();
            
            // Tutup modal
            bootstrap.Modal.getInstance(document.getElementById('restockModal')).hide();
            
            // Tampilkan notifikasi
            alert(`Berhasil memindahkan ${qty} item ke display`);
            
            // Perbarui notifikasi stok rendah
            showLowStockAlert();
          }
        });

        // Event listener untuk konfirmasi pesanan ke supplier
        document.getElementById('confirmOrder').addEventListener('click', function() {
          const produkId = parseInt(document.getElementById('orderProdukId').value);
          const qty = parseInt(document.getElementById('orderQty').value);
          const notes = document.getElementById('orderNotes').value;
          
          if (!qty || qty <= 0) {
            alert('Masukkan jumlah yang valid');
            return;
          }
          
          // Dalam aplikasi nyata, ini akan mengirim request ke server
          const produkIndex = produkData.findIndex(p => p.id === produkId);
          if (produkIndex !== -1) {
            // Biasanya ini akan menambah pesanan ke database, bukan langsung mengupdate stok
            // Tapi untuk demo, kita akan langsung tambah stok gudang
            produkData[produkIndex].gudang += qty;
            
            // Update tampilan tabel
            populateProductTable();
            
            // Tutup modal
            bootstrap.Modal.getInstance(document.getElementById('orderSupplierModal')).hide();
            
            // Tampilkan notifikasi
            alert(`Berhasil memesan ${qty} ${produkData[produkIndex].nama} dari ${getSupplierName(produkData[produkIndex].supplier)}${notes ? '\nCatatan: ' + notes : ''}`);
            
            // Perbarui notifikasi stok rendah
            showLowStockAlert();
          }
        });

        // Event listener untuk simpan produk baru
        document.getElementById('simpanProduk').addEventListener('click', function() {
          const nama = document.getElementById('namaProduk').value;
          const sku = document.getElementById('skuProduk').value;
          const kategoriSelect = document.getElementById('kategoriProduk');
          const kategori = kategoriSelect.options[kategoriSelect.selectedIndex].text;
          const harga = parseInt(document.getElementById('hargaProduk').value);
          const stokGudang = parseInt(document.getElementById('stokGudang').value);
          const supplier = document.getElementById('supplierProduk').value;
          
          // Validasi input
          if (!nama || !sku || !kategori || isNaN(harga) || isNaN(stokGudang) || !supplier) {
            alert('Harap isi semua field dengan benar');
            return;
          }
          
          // Buat ID baru (dalam aplikasi nyata, ini akan di-generate oleh database)
          const newId = produkData.length > 0 ? Math.max(...produkData.map(p => p.id)) + 1 : 1;
          
          // Tambahkan produk baru ke array (dalam aplikasi nyata, ini akan disimpan ke database)
          const newProduk = {
            id: newId,
            nama: nama,
            sku: sku,
            kategori: kategori,
            harga: harga,
            display: 0,
            displayMax: 10, // Default untuk display
            gudang: stokGudang,
            gudangMax: Math.max(50, stokGudang * 2), // Default untuk gudang
            supplier: supplier
          };
          
          produkData.push(newProduk);
          
          // Update tampilan tabel
          populateProductTable();
          
          // Reset form
          document.getElementById('produkForm').reset();
          
          // Tutup modal
          bootstrap.Modal.getInstance(document.getElementById('tambahProdukModal')).hide();
          
          // Tampilkan notifikasi
          alert(`Produk ${newProduk.nama} berhasil ditambahkan`);
          
          // Perbarui notifikasi stok rendah
          showLowStockAlert();
        });

        // Event listener untuk simpan edit produk
        document.getElementById('simpanEditProduk').addEventListener('click', function() {
          const produkId = parseInt(document.getElementById('editProdukId').value);
          const nama = document.getElementById('editNamaProduk').value;
          const sku = document.getElementById('editSkuProduk').value;
          const kategori = document.getElementById('editKategoriProduk').value;
          const harga = parseInt(document.getElementById('editHargaProduk').value);
          const displayMax = parseInt(document.getElementById('editDisplayMax').value);
          
          // Validasi input
          if (!nama || !sku || !kategori || isNaN(harga) || isNaN(displayMax)) {
            alert('Harap isi semua field dengan benar');
            return;
          }
          
          // Update data produk
          const produkIndex = produkData.findIndex(p => p.id === produkId);
          if (produkIndex !== -1) {
            produkData[produkIndex] = {
              ...produkData[produkIndex],
              nama,
              sku,
              kategori,
              harga,
              displayMax
            };
            
            // Update tampilan tabel
            populateProductTable();
            
            // Tutup modal
            bootstrap.Modal.getInstance(document.getElementById('editProdukModal')).hide();
            
            // Tampilkan notifikasi
            alert('Perubahan produk berhasil disimpan');
          }
        });

        // Inisialisasi tabel produk
        populateProductTable();
        showLowStockAlert();
      });
    