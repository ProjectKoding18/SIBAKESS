const dataMasjid = JSON.parse(localStorage.getItem("dataMasjid")) || [];
const dataGereja = JSON.parse(localStorage.getItem("dataGereja")) || [];
const dataVihara = JSON.parse(localStorage.getItem("dataVihara")) || [];
const dataPramuka = JSON.parse(localStorage.getItem("dataPramuka")) || [];

const hariIni = new Date().toLocaleDateString('sv-SE');

const masjidHariIni = dataMasjid.filter(d => d.tanggal === hariIni).length;
const gerejaHariIni = dataGereja.filter(d => d.tanggal === hariIni).length;
const viharaHariIni = dataVihara.filter(d => d.tanggal === hariIni).length;
const pramukaHariIni = dataPramuka.filter(d => d.tanggal === hariIni).length;

document.getElementById("countMasjid").innerText = `${masjidHariIni} Orang`;
document.getElementById("countGereja").innerText = `${gerejaHariIni} Orang`;
document.getElementById("countVihara").innerText = `${viharaHariIni} Orang`;
document.getElementById("countPramuka").innerText = `${pramukaHariIni} Orang`;


const total = masjidHariIni + gerejaHariIni + viharaHariIni + pramukaHariIni;
document.getElementById("totalPembinaan").innerText = `Total Pembinaan Hari Ini: ${total}`;

// GRAFIK
const ctx = document.getElementById("chartPembinaan");
new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Masjid', 'Gereja', 'Vihara', 'Pramuka'],
    datasets: [{
      label: 'Jumlah Kehadiran',
      data: [masjidHariIni, gerejaHariIni, viharaHariIni, pramukaHariIni],
      backgroundColor: '#1f3c88'
    }]
  },
  options: {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 }
      }
    }
  }
});
