let dataMasjid = JSON.parse(localStorage.getItem("dataMasjid")) || [];

const formMasjid = document.getElementById("formMasjid");
const tabelMasjid = document.getElementById("tabelMasjid");
const totalMasjid = document.getElementById("totalMasjid");
const searchMasjid = document.getElementById("searchMasjid");

// tampilkan data saat halaman dibuka
tampilkanTabel(dataMasjid);

formMasjid.addEventListener("submit", function(e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value;
  const registrasi = document.getElementById("registrasi").value;
  const ibadah = document.getElementById("ibadah").value;
  const tanggal = document.getElementById("tanggal").value;

  const data = { nama, registrasi, ibadah, tanggal };
  dataMasjid.push(data);

  simpanLocal();
  tampilkanTabel(dataMasjid);
  formMasjid.reset();
});

function tampilkanTabel(data) {
  tabelMasjid.innerHTML = "";
  data.forEach((item, index) => {
    tabelMasjid.innerHTML += `
      <tr>
        <td>${item.nama}</td>
        <td>${item.registrasi}</td>
        <td>${item.ibadah}</td>
        <td>${item.tanggal}</td>
        <td><button onclick="hapusMasjid(${index})">Hapus</button></td>
      </tr>
    `;
  });
  totalMasjid.innerText = "Total kehadiran hari ini: " + data.length;
}

function hapusMasjid(index) {
  dataMasjid.splice(index, 1);
  simpanLocal();
  tampilkanTabel(dataMasjid);
}

function simpanLocal() {
  localStorage.setItem("dataMasjid", JSON.stringify(dataMasjid));
}

// SEARCH
searchMasjid.addEventListener("keyup", function() {
  const keyword = searchMasjid.value.toLowerCase();
  const hasil = dataMasjid.filter(item =>
    item.nama.toLowerCase().includes(keyword) ||
    item.registrasi.toLowerCase().includes(keyword)
  );
  tampilkanTabel(hasil);
});

// FILTER
function filterMasjid() {
  const filterIbadah = document.getElementById("filterIbadah").value;
  const filterTanggal = document.getElementById("filterTanggal").value;

  let hasil = dataMasjid;

  if (filterIbadah !== "") {
    hasil = hasil.filter(item => item.ibadah === filterIbadah);
  }

  if (filterTanggal !== "") {
    hasil = hasil.filter(item => item.tanggal === filterTanggal);
  }

  tampilkanTabel(hasil);
}

function resetFilterMasjid() {
  document.getElementById("filterIbadah").value = "";
  document.getElementById("filterTanggal").value = "";
  tampilkanTabel(dataMasjid);
}
