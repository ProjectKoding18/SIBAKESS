let dataInfo = JSON.parse(localStorage.getItem("dataInfo")) || [];

const infoGrid = document.getElementById("infoGrid");

function renderInfo() {
  infoGrid.innerHTML = "";

  if (dataInfo.length === 0) {
    infoGrid.innerHTML = "<p style='color:#888'>Belum ada info terbaru.</p>";
    return;
  }

  dataInfo.forEach((item, index) => {
    infoGrid.innerHTML += `
      <div class="info-card">
        <img src="logo-lapasus.png" alt="Lapasus GS">
        <h4>${item.judul}</h4>
        <small>${item.tanggal}</small>
      </div>
    `;
  });
}

function tambahInfo() {
  const judul = document.getElementById("judulInfo").value;
  const tanggal = document.getElementById("tanggalInfo").value;

  if (judul === "" || tanggal === "") {
    alert("Judul dan tanggal wajib diisi!");
    return;
  }

  const data = { judul, tanggal };
  dataInfo.unshift(data); // biar yang terbaru di atas

  localStorage.setItem("dataInfo", JSON.stringify(dataInfo));
  renderInfo();

  document.getElementById("judulInfo").value = "";
  document.getElementById("tanggalInfo").value = "";
}

// tampilkan saat halaman dibuka
renderInfo();
