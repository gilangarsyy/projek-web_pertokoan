
  document.addEventListener("DOMContentLoaded", function () {
    const restokButtons = document.querySelectorAll(".restok-btn");
    const restokModal = new bootstrap.Modal(document.getElementById("restokModal"));
    const restokForm = document.getElementById("restokForm");

    restokButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nama = btn.getAttribute("data-nama");
        const id = btn.getAttribute("data-id");

        document.getElementById("restokId").value = id;
        document.getElementById("restokNama").value = nama;
        document.getElementById("jumlahRestok").value = "";

        restokModal.show();
      });
    });

    restokForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const id = document.getElementById("restokId").value;
      const jumlah = document.getElementById("jumlahRestok").value;

      // Simulasi proses restok (gantikan ini dengan logika backend)
      alert(`Barang ID ${id} berhasil direstok sebanyak ${jumlah} pcs.`);

      restokModal.hide();
    });
  });

