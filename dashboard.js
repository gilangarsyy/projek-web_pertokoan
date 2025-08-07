
// script/dashboard.js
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





new Chart(document.getElementById("salesChart"), {
  type: "line",
  data: {
    labels: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"],
    datasets: [{
      label: "Penjualan Harian",
      data: [400000, 520000, 300000, 600000, 450000, 700000, 350000],
      borderColor: "#0d6efd",
      backgroundColor: "rgba(13,110,253,0.15)",
      fill: true,
      tension: 0.4,
      pointBackgroundColor: "#fff",
      pointBorderColor: "#0d6efd"
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
    x: {
      ticks: {
        color: "#ffffff" // Warna label di sumbu X
      },
      grid: {
        color: "rgba(255,255,255,0.1)" // warna garis bantu sumbu X
      }
    },
    y: {
      ticks: {
        color: "#ffffff", // Warna label di sumbu Y
        callback: function(value) {
          return "Rp " + value.toLocaleString("id-ID");
        }
      },
      grid: {
        color: "rgba(255,255,255,0.1)" // warna garis bantu sumbu Y
      }
    }
  }
}
  }
);

// ini adalah js icon laporan
// Inisialisasi tooltip Bootstrap
  const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  tooltipTriggerList.forEach(el => {
    new bootstrap.Tooltip(el);
  });