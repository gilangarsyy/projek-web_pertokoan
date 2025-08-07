// daftarbarang.js

// daftarbarang.js - Tambahkan di bagian atas file sebelum DOMContentLoaded

// Inisialisasi AOS (Animate On Scroll)
AOS.init({
  duration: 800,
  easing: 'ease-in-out-quad',
  once: true, // Animasi hanya terjadi sekali
  offset: 120
});

document.addEventListener('DOMContentLoaded', function() {
  // Animasi untuk elemen judul
  const sectionTitle = document.querySelector('.section-title');
  if (sectionTitle) {
    sectionTitle.style.opacity = '0';
    sectionTitle.style.transform = 'translateY(20px)';
    sectionTitle.style.transition = 'all 0.6s ease-out';
    
    setTimeout(() => {
      sectionTitle.style.opacity = '1';
      sectionTitle.style.transform = 'translateY(0)';
    }, 300);
  }

  // Animasi untuk panel filter
  const filterPanel = document.querySelector('.filter-panel');
  if (filterPanel) {
    filterPanel.style.opacity = '0';
    filterPanel.style.transform = 'translateY(20px)';
    filterPanel.style.transition = 'all 0.6s ease-out 0.2s';
    
    setTimeout(() => {
      filterPanel.style.opacity = '1';
      filterPanel.style.transform = 'translateY(0)';
    }, 500);
  }

  // Animasi untuk tombol tambah produk
  const addButton = document.querySelector('.btn-add-product-small');
  if (addButton) {
    addButton.style.opacity = '0';
    addButton.style.transform = 'translateY(20px)';
    addButton.style.transition = 'all 0.6s ease-out 0.3s';
    
    setTimeout(() => {
      addButton.style.opacity = '1';
      addButton.style.transform = 'translateY(0)';
    }, 600);
  }

  // Animasi untuk kartu produk (staggered animation)
  const productItems = document.querySelectorAll('.product-item');
  productItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'scale(0.95)';
    item.style.transition = `all 0.5s ease-out ${0.4 + (index * 0.1)}s`;
    
    setTimeout(() => {
      item.style.opacity = '1';
      item.style.transform = 'scale(1)';
    }, 700 + (index * 100));
  });

  // Animasi untuk modal (jika ada)
  const modals = document.querySelectorAll('.modal');
  modals.forEach(modal => {
    modal.addEventListener('show.bs.modal', function() {
      const modalContent = this.querySelector('.modal-content');
      modalContent.style.opacity = '0';
      modalContent.style.transform = 'translateY(-20px)';
      
      setTimeout(() => {
        modalContent.style.opacity = '1';
        modalContent.style.transform = 'translateY(0)';
        modalContent.style.transition = 'all 0.3s ease-out';
      }, 10);
    });
  });


});


// Menambahkan class 'active' pada link navbar sesuai dengan halaman yang sedang aktif
  document.addEventListener("DOMContentLoaded", function () {
    // Ambil semua link di navbar
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    // Ambil nama file halaman saat ini dari URL
    const currentPage = window.location.pathname.split("/").pop();

    // Cek dan tambahkan class 'active' jika href cocok dengan halaman
    navLinks.forEach(link => {
      const href = link.getAttribute("href");

      // Cek jika link sesuai halaman saat ini
      if (href === currentPage) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  });




document.addEventListener('DOMContentLoaded', function() {
    // Inisialisasi tooltip Bootstrap
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Preview gambar saat upload
    const gambarProduk = document.getElementById('gambarProduk');
    const previewGambar = document.getElementById('previewGambar');
    
    if (gambarProduk && previewGambar) {
        gambarProduk.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    previewGambar.src = e.target.result;
                    previewGambar.classList.remove('d-none');
                }
                reader.readAsDataURL(file);
            }
        });
    }
    // Reset filter button
    const resetFilterBtn = document.getElementById('resetFilterBtn');
    if (resetFilterBtn) {
        resetFilterBtn.addEventListener('click', function() {
            document.getElementById('searchInput').value = '';
            document.getElementById('filter-category').value = '';
            document.getElementById('filter-location').value = '';
            document.getElementById('filter-status').value = '';
            document.getElementById('filter-supplier').value = '';
            filterProducts(); // Panggil fungsi filter untuk reset tampilan
        });
    }

    // Fungsi untuk filter produk
    function filterProducts() {
        const searchInput = document.getElementById('searchInput').value.toLowerCase();
        const categoryFilter = document.getElementById('filter-category').value;
        const locationFilter = document.getElementById('filter-location').value;
        const statusFilter = document.getElementById('filter-status').value;
        const supplierFilter = document.getElementById('filter-supplier').value;

        const productItems = document.querySelectorAll('.product-item');

        productItems.forEach(item => {
            const productName = item.querySelector('.product-title').textContent.toLowerCase();
            const productCategory = item.getAttribute('data-category');
            const productLocation = item.getAttribute('data-location');
            const productStatus = item.getAttribute('data-status');
            const productSupplier = item.getAttribute('data-supplier');

            const nameMatch = productName.includes(searchInput);
            const categoryMatch = categoryFilter === '' || productCategory === categoryFilter;
            const locationMatch = locationFilter === '' || productLocation === locationFilter;
            const statusMatch = statusFilter === '' || productStatus === statusFilter;
            const supplierMatch = supplierFilter === '' || productSupplier === supplierFilter;

            if (nameMatch && categoryMatch && locationMatch && statusMatch && supplierMatch) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    }

    // Event listeners untuk filter
    document.getElementById('searchInput').addEventListener('input', filterProducts);
    document.getElementById('filter-category').addEventListener('change', filterProducts);
    document.getElementById('filter-location').addEventListener('change', filterProducts);
    document.getElementById('filter-status').addEventListener('change', filterProducts);
    document.getElementById('filter-supplier').addEventListener('change', filterProducts);

    // Modal Detail Produk
    const detailModal = new bootstrap.Modal(document.getElementById('detailProdukModal'));
    const viewButtons = document.querySelectorAll('.btn-view');
    
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productImage = productCard.querySelector('.product-image img').src;
            const productName = productCard.querySelector('.product-title').textContent;
            const productSubtitle = productCard.querySelector('.product-subtitle').textContent;
            const productLocation = productCard.querySelector('.badge-status').textContent;
            const productStock = productCard.querySelector('.product-stock strong').textContent;
            
            // Set data ke modal detail
            document.getElementById('detailFotoProduk').src = productImage;
            document.getElementById('detailNamaProduk').textContent = productName;
            document.getElementById('detailKategori').textContent = productSubtitle;
            document.getElementById('detailLokasi').textContent = productLocation;
            document.getElementById('detailStok').textContent = productStock;
            
            // Generate random data untuk field lainnya (simulasi)
            document.getElementById('detailKodeProduk').textContent = 'PRD-' + Math.floor(1000 + Math.random() * 9000);
            document.getElementById('detailStatusProduk').textContent = productStock === '0' ? 'Habis' : 'Tersedia';
            document.getElementById('detailSupplier').textContent = this.closest('.product-item').getAttribute('data-supplier');
            document.getElementById('detailUpdated').textContent = new Date().toLocaleDateString('id-ID');
            document.getElementById('detailExpired').textContent = new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toLocaleDateString('id-ID');
            document.getElementById('detailDeskripsi').textContent = 'Produk ' + productName + ' adalah ' + productSubtitle + ' dengan kualitas terbaik.';
            
            // Tampilkan modal
            detailModal.show();
        });
    });

    // Fungsi untuk edit produk
    const editBtn = document.getElementById('editBtn');
    const saveBtn = document.getElementById('saveBtn');
    const cancelBtn = document.getElementById('cancelBtn');
    const hapusBtn = document.getElementById('hapusBtn');
    const viewDetail = document.getElementById('viewDetailProduk');
    const formEdit = document.getElementById('formEditProduk');

    if (editBtn && saveBtn && cancelBtn && viewDetail && formEdit) {
        editBtn.addEventListener('click', function() {
            viewDetail.classList.add('d-none');
            formEdit.classList.remove('d-none');
            editBtn.classList.add('d-none');
            hapusBtn.classList.add('d-none');
            saveBtn.classList.remove('d-none');
            cancelBtn.classList.remove('d-none');
            
            // Isi form edit dengan data yang ada
            document.getElementById('editNamaProduk').value = document.getElementById('detailNamaProduk').textContent;
            document.getElementById('editKodeProduk').value = document.getElementById('detailKodeProduk').textContent;
            document.getElementById('editKategori').value = document.getElementById('detailKategori').textContent;
            document.getElementById('editStatus').value = document.getElementById('detailStatusProduk').textContent;
            document.getElementById('editStok').value = document.getElementById('detailStok').textContent.split('/')[0];
            document.getElementById('editLokasi').value = document.getElementById('detailLokasi').textContent;
            document.getElementById('editSupplier').value = document.getElementById('detailSupplier').textContent;
            document.getElementById('editUpdated').value = new Date().toISOString().split('T')[0];
            document.getElementById('editExpired').value = new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0];
            document.getElementById('editDeskripsi').value = document.getElementById('detailDeskripsi').textContent;
        });

        cancelBtn.addEventListener('click', function() {
            viewDetail.classList.remove('d-none');
            formEdit.classList.add('d-none');
            editBtn.classList.remove('d-none');
            hapusBtn.classList.remove('d-none');
            saveBtn.classList.add('d-none');
            cancelBtn.classList.add('d-none');
        });

        saveBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Update data di view detail
            document.getElementById('detailNamaProduk').textContent = document.getElementById('editNamaProduk').value;
            document.getElementById('detailKategori').textContent = document.getElementById('editKategori').value;
            document.getElementById('detailStatusProduk').textContent = document.getElementById('editStatus').value;
            document.getElementById('detailStok').textContent = document.getElementById('editStok').value + '/100';
            document.getElementById('detailLokasi').textContent = document.getElementById('editLokasi').value;
            document.getElementById('detailSupplier').textContent = document.getElementById('editSupplier').value;
            document.getElementById('detailUpdated').textContent = new Date(document.getElementById('editUpdated').value).toLocaleDateString('id-ID');
            document.getElementById('detailExpired').textContent = new Date(document.getElementById('editExpired').value).toLocaleDateString('id-ID');
            document.getElementById('detailDeskripsi').textContent = document.getElementById('editDeskripsi').value;
            
            // Kembalikan ke mode view
            viewDetail.classList.remove('d-none');
            formEdit.classList.add('d-none');
            editBtn.classList.remove('d-none');
            hapusBtn.classList.remove('d-none');
            saveBtn.classList.add('d-none');
            cancelBtn.classList.add('d-none');
            
            // Tampilkan notifikasi sukses
            Swal.fire({
                icon: 'success',
                title: 'Berhasil!',
                text: 'Data produk berhasil diperbarui.',
                confirmButtonColor: '#0d6efd'
            });
        });
    }

    // Fungsi untuk hapus produk
    if (hapusBtn) {
        hapusBtn.addEventListener('click', function() {
            Swal.fire({
                title: 'Apakah Anda yakin?',
                text: "Anda tidak dapat mengembalikan data yang telah dihapus!",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Ya, hapus!',
                cancelButtonText: 'Batal'
            }).then((result) => {
                if (result.isConfirmed) {
                    detailModal.hide();
                    Swal.fire(
                        'Terhapus!',
                        'Data produk telah dihapus.',
                        'success'
                    );
                }
            });
        });
    }

    // Form Tambah Produk
    const formTambahProduk = document.getElementById('formTambahProduk');
    if (formTambahProduk) {
        formTambahProduk.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Tutup modal
            const modal = bootstrap.Modal.getInstance(document.getElementById('tambahProdukModal'));
            modal.hide();
            
            // Tampilkan notifikasi sukses
            Swal.fire({
                icon: 'success',
                title: 'Berhasil!',
                text: 'Produk baru berhasil ditambahkan.',
                confirmButtonColor: '#0d6efd'
            });
            
            // Reset form
            this.reset();
            if (previewGambar) {
                previewGambar.src = '';
                previewGambar.classList.add('d-none');
            }
        });
    }
});


  document.getElementById("exportExcelBtn").addEventListener("click", function () {
    // Ambil semua produk yang terlihat (tidak tersembunyi karena filter)
    const items = document.querySelectorAll('.product-item:not(.d-none)');

    if (items.length === 0) {
      alert("Tidak ada produk untuk diexport.");
      return;
    }

    const data = [];

    items.forEach(item => {
      data.push({
        Nama: item.querySelector('.product-name')?.innerText || '',
        Kategori: item.dataset.category || '',
        Lokasi: item.dataset.lokasi || '',
        Status: item.dataset.status || '',
        Supplier: item.dataset.supplier || '',
      });
    });

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Produk");

    const today = new Date().toISOString().slice(0, 10);
    const filename = `produk-${today}.xlsx`;
    XLSX.writeFile(workbook, filename);

    // Tampilkan notifikasi
    const toastEl = document.getElementById('exportToast');
    const toast = new bootstrap.Toast(toastEl);
    toast.show();
  });

