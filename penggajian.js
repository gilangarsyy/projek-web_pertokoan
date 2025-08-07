// penggajian.js

document.addEventListener('DOMContentLoaded', function() {
    // Inisialisasi tooltip
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Format input gaji dengan separator ribuan
    const formatCurrencyInputs = document.querySelectorAll('input[type="text"][value*=","]');
    formatCurrencyInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            // Hapus semua karakter non-digit
            let value = this.value.replace(/\D/g, '');
            
            // Format dengan separator ribuan
            if (value.length > 0) {
                value = parseInt(value, 10).toLocaleString('id-ID');
            }
            
            this.value = value;
            calculateTotalSalary();
        });
    });

    // Fungsi untuk menghitung total gaji
    function calculateTotalSalary() {
        const basicSalaryInput = document.querySelector('input[value="4,500,000"]');
        const bonusInput = document.querySelector('input[placeholder="0"]:not([placeholder*="Potongan"])');
        const deductionInput = document.querySelector('input[placeholder="0"][placeholder*="Potongan"]');
        const totalSalaryInput = document.querySelector('.modal-body input[readonly]');

        // Parse nilai input ke angka
        const parseToNumber = (str) => parseInt(str.replace(/\D/g, ''), 10) || 0;

        const basicSalary = parseToNumber(basicSalaryInput.value);
        const bonus = parseToNumber(bonusInput.value);
        const deduction = parseToNumber(deductionInput.value);

        // Hitung total gaji
        const total = basicSalary + bonus - deduction;

        // Format total ke format mata uang
        totalSalaryInput.value = total.toLocaleString('id-ID');
    }

    // Panggil fungsi saat input bonus atau potongan berubah
    const salaryInputs = document.querySelectorAll('.modal-body input[type="text"]:not([readonly])');
    salaryInputs.forEach(input => {
        input.addEventListener('input', calculateTotalSalary);
    });

    // Simulasi data untuk tabel penggajian
    const salaryData = [
        {
            id: "#PGJ-2024-001",
            name: "Budi Santoso",
            position: "Admin",
            basicSalary: "Rp4.500.000",
            bonus: "Rp500.000",
            deduction: "Rp0",
            total: "Rp5.000.000",
            status: "Lunas",
            date: "5 Juni 2024"
        },
        {
            id: "#PGJ-2024-002",
            name: "Siti Aminah",
            position: "Kasir",
            basicSalary: "Rp3.800.000",
            bonus: "Rp200.000",
            deduction: "Rp0",
            total: "Rp4.000.000",
            status: "Lunas",
            date: "5 Juni 2024"
        },
        {
            id: "#PGJ-2024-003",
            name: "Agus Wijaya",
            position: "Kasir",
            basicSalary: "Rp3.800.000",
            bonus: "Rp150.000",
            deduction: "Rp50.000",
            total: "Rp3.900.000",
            status: "Lunas",
            date: "5 Juni 2024"
        },
        {
            id: "#PGJ-2024-004",
            name: "Dewi Lestari",
            position: "Admin",
            basicSalary: "Rp4.500.000",
            bonus: "Rp250.000",
            deduction: "Rp0",
            total: "Rp4.750.000",
            status: "Lunas",
            date: "5 Juni 2024"
        },
        {
            id: "#PGJ-2024-005",
            name: "Rudi Hermawan",
            position: "Pramuniaga",
            basicSalary: "Rp3.500.000",
            bonus: "Rp100.000",
            deduction: "Rp0",
            total: "Rp3.600.000",
            status: "Proses",
            date: "5 Juni 2024"
        }
    ];

    // Fungsi untuk mengupdate ringkasan penggajian
    function updateSalarySummary() {
        const totalSalary = salaryData.reduce((sum, item) => {
            return sum + parseInt(item.total.replace(/\D/g, ''), 10);
        }, 0);

        const paidEmployees = salaryData.filter(item => item.status === "Lunas").length;
        
        // Update UI
        document.querySelector('.text-warning.mb-0').textContent = `Rp${totalSalary.toLocaleString('id-ID')}`;
        document.querySelectorAll('.text-warning.mb-0')[1].textContent = salaryData.length;
    }

    // Panggil fungsi update summary
    updateSalarySummary();

    // Event listener untuk tombol simpan penggajian
    const saveSalaryBtn = document.querySelector('.modal-footer .btn-warning');
    saveSalaryBtn.addEventListener('click', function() {
        // Dapatkan nilai dari form
        const employeeSelect = document.querySelector('.modal-body select');
        const selectedEmployee = employeeSelect.options[employeeSelect.selectedIndex].text;
        const [name, position] = selectedEmployee.split(' - ');
        
        const periodInput = document.querySelector('input[type="month"]');
        const period = new Date(periodInput.value).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
        
        const basicSalary = document.querySelector('input[value="4,500,000"]').value;
        const bonus = document.querySelector('input[placeholder="0"]:not([placeholder*="Potongan"])').value || '0';
        const deduction = document.querySelector('input[placeholder="0"][placeholder*="Potongan"]').value || '0';
        const total = document.querySelector('.modal-body input[readonly]').value;
        
        // Buat ID baru
        const newId = `#PGJ-${new Date().getFullYear()}-${String(salaryData.length + 1).padStart(3, '0')}`;
        
        // Tambahkan data baru
        const newSalary = {
            id: newId,
            name: name,
            position: position,
            basicSalary: `Rp${basicSalary}`,
            bonus: `Rp${bonus}`,
            deduction: `Rp${deduction}`,
            total: `Rp${total}`,
            status: "Lunas",
            date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
        };
        
        salaryData.unshift(newSalary);
        
        // Update tabel
        updateSalaryTable();
        
        // Update summary
        updateSalarySummary();
        
        // Tutup modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('tambahGajiModal'));
        modal.hide();
        
        // Reset form
        document.querySelector('.modal-body form').reset();
        document.querySelector('.modal-body input[readonly]').value = '0';
        
        // Tampilkan notifikasi
        showAlert('Penggajian berhasil ditambahkan!', 'success');
    });

    // Fungsi untuk menampilkan alert
    function showAlert(message, type) {
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed top-0 end-0 m-3`;
        alertDiv.setAttribute('role', 'alert');
        alertDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        `;
        
        document.body.appendChild(alertDiv);
        
        // Hilangkan alert setelah 3 detik
        setTimeout(() => {
            alertDiv.classList.remove('show');
            setTimeout(() => alertDiv.remove(), 150);
        }, 3000);
    }

    // Fungsi untuk mengupdate tabel penggajian
    function updateSalaryTable() {
        const tbody = document.querySelector('.salary-table tbody');
        tbody.innerHTML = '';
        
        salaryData.forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.id}</td>
                <td>${item.name}</td>
                <td>${item.position}</td>
                <td>${item.basicSalary}</td>
                <td>${item.bonus}</td>
                <td>${item.deduction}</td>
                <td class="fw-bold">${item.total}</td>
                <td><span class="status-${item.status === 'Lunas' ? 'paid' : 'pending'}">${item.status}</span></td>
                <td>
                    <button class="btn btn-sm btn-outline-warning me-1 view-btn" data-id="${item.id}">
                        <i class="bi bi-eye"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-light receipt-btn" data-id="${item.id}">
                        <i class="bi bi-receipt"></i>
                    </button>
                </td>
            `;
            
            tbody.appendChild(row);
        });
        
        // Tambahkan event listener untuk tombol view dan receipt
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                viewSalaryDetails(id);
            });
        });
        
        document.querySelectorAll('.receipt-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                generateReceipt(id);
            });
        });
    }

    // Fungsi untuk melihat detail gaji
    function viewSalaryDetails(id) {
        const salary = salaryData.find(item => item.id === id);
        if (salary) {
            alert(`Detail Penggajian:\n
ID: ${salary.id}\n
Nama: ${salary.name}\n
Jabatan: ${salary.position}\n
Gaji Pokok: ${salary.basicSalary}\n
Bonus: ${salary.bonus}\n
Potongan: ${salary.deduction}\n
Total: ${salary.total}\n
Status: ${salary.status}\n
Tanggal: ${salary.date}`);
        }
    }

    // Fungsi untuk generate receipt
    function generateReceipt(id) {
        const salary = salaryData.find(item => item.id === id);
        if (salary) {
            // Ini hanya simulasi, dalam aplikasi nyata bisa menggunakan library seperti jsPDF
            const receiptWindow = window.open('', '_blank');
            receiptWindow.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Slip Gaji - ${salary.id}</title>
                    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
                    <style>
                        body { font-family: Arial, sans-serif; }
                        .receipt-header { border-bottom: 2px solid #000; margin-bottom: 20px; }
                        .receipt-footer { border-top: 2px solid #000; margin-top: 20px; padding-top: 10px; }
                    </style>
                </head>
                <body>
                    <div class="container mt-4">
                        <div class="text-center mb-4">
                            <h2>TokoMitra</h2>
                            <p>Jl. Contoh No. 123, Jakarta</p>
                            <p>Telp: (021) 12345678</p>
                        </div>
                        
                        <div class="receipt-header">
                            <h4 class="text-center">SLIP GAJI KARYAWAN</h4>
                            <div class="row">
                                <div class="col-md-6">
                                    <p><strong>ID:</strong> ${salary.id}</p>
                                    <p><strong>Nama:</strong> ${salary.name}</p>
                                    <p><strong>Jabatan:</strong> ${salary.position}</p>
                                </div>
                                <div class="col-md-6 text-end">
                                    <p><strong>Periode:</strong> ${salary.date}</p>
                                    <p><strong>Status:</strong> ${salary.status}</p>
                                </div>
                            </div>
                        </div>
                        
                        <table class="table table-bordered">
                            <thead>
                                <tr>
                                    <th>Keterangan</th>
                                    <th class="text-end">Jumlah (Rp)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Gaji Pokok</td>
                                    <td class="text-end">${salary.basicSalary.replace('Rp', '')}</td>
                                </tr>
                                <tr>
                                    <td>Bonus</td>
                                    <td class="text-end">${salary.bonus.replace('Rp', '')}</td>
                                </tr>
                                <tr>
                                    <td>Potongan</td>
                                    <td class="text-end">${salary.deduction.replace('Rp', '')}</td>
                                </tr>
                                <tr class="table-active">
                                    <td><strong>Total Gaji</strong></td>
                                    <td class="text-end"><strong>${salary.total.replace('Rp', '')}</strong></td>
                                </tr>
                            </tbody>
                        </table>
                        
                        <div class="receipt-footer">
                            <div class="row">
                                <div class="col-md-6">
                                    <p>Diterima oleh,</p>
                                    <br><br><br>
                                    <p>(${salary.name})</p>
                                </div>
                                <div class="col-md-6 text-end">
                                    <p>Jakarta, ${new Date().toLocaleDateString('id-ID')}</p>
                                    <p>Disetujui oleh,</p>
                                    <br><br><br>
                                    <p>(Owner TokoMitra)</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </body>
                </html>
            `);
            receiptWindow.document.close();
        }
    }

    // Event listener untuk tombol export
    document.querySelector('.btn-outline-light:nth-of-type(2)').addEventListener('click', function() {
        // Simulasi export data ke CSV
        let csvContent = "ID,Nama,Jabatan,Gaji Pokok,Bonus,Potongan,Total,Status,Tanggal\n";
        
        salaryData.forEach(item => {
            csvContent += `${item.id},${item.name},${item.position},${item.basicSalary.replace('Rp', '')},${item.bonus.replace('Rp', '')},${item.deduction.replace('Rp', '')},${item.total.replace('Rp', '')},${item.status},${item.date}\n`;
        });
        
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `laporan_penggajian_${new Date().toISOString().slice(0,10)}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showAlert('Data berhasil diexport ke CSV!', 'success');
    });

    // Event listener untuk tombol cetak
    document.querySelector('.btn-outline-light:nth-of-type(1)').addEventListener('click', function() {
        // Simulasi cetak laporan
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Laporan Penggajian - TokoMitra</title>
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
                <style>
                    body { font-family: Arial, sans-serif; }
                    @media print {
                        .no-print { display: none; }
                    }
                </style>
            </head>
            <body>
                <div class="container mt-4">
                    <div class="text-center mb-4">
                        <h2>TokoMitra</h2>
                        <h4>Laporan Penggajian Bulan Juni 2025</h4>
                        <p>Dicetak pada: ${new Date().toLocaleDateString('id-ID')}</p>
                    </div>
                    
                    <table class="table table-bordered">
                        <thead class="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Nama</th>
                                <th>Jabatan</th>
                                <th>Gaji Pokok</th>
                                <th>Bonus</th>
                                <th>Potongan</th>
                                <th>Total</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${salaryData.map(item => `
                                <tr>
                                    <td>${item.id}</td>
                                    <td>${item.name}</td>
                                    <td>${item.position}</td>
                                    <td>${item.basicSalary}</td>
                                    <td>${item.bonus}</td>
                                    <td>${item.deduction}</td>
                                    <td>${item.total}</td>
                                    <td>${item.status}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                        <tfoot class="table-active">
                            <tr>
                                <td colspan="3"><strong>Total</strong></td>
                                <td>${salaryData.reduce((sum, item) => sum + parseInt(item.basicSalary.replace(/\D/g, ''), 10), 0).toLocaleString('id-ID')}</td>
                                <td>${salaryData.reduce((sum, item) => sum + parseInt(item.bonus.replace(/\D/g, ''), 10), 0).toLocaleString('id-ID')}</td>
                                <td>${salaryData.reduce((sum, item) => sum + parseInt(item.deduction.replace(/\D/g, ''), 10), 0).toLocaleString('id-ID')}</td>
                                <td colspan="2"><strong>Rp${salaryData.reduce((sum, item) => sum + parseInt(item.total.replace(/\D/g, ''), 10), 0).toLocaleString('id-ID')}</strong></td>
                            </tr>
                        </tfoot>
                    </table>
                    
                    <div class="mt-5 no-print">
                        <button class="btn btn-primary" onclick="window.print()">Cetak</button>
                        <button class="btn btn-secondary ms-2" onclick="window.close()">Tutup</button>
                    </div>
                </div>
            </body>
            </html>
        `);
        printWindow.document.close();
    });
});