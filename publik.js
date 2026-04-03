let dataKesehatan = JSON.parse(localStorage.getItem("dataKesehatan")) || [];

function cariWBP(){

let keyword = document.getElementById("cari").value.toLowerCase()
let hasil = document.getElementById("hasil")

let ditemukan = dataKesehatan.find(data =>

data.nama.toLowerCase().includes(keyword) ||
data.registrasi.toLowerCase().includes(keyword)

)

if(ditemukan){

hasil.innerHTML = `

<div class="card">

${ditemukan.foto ? `<img src="${ditemukan.foto}">` : ""}

<p><b>Nama:</b> ${ditemukan.nama}</p>
<p><b>No Registrasi:</b> ${ditemukan.registrasi}</p>
<p><b>Keluhan:</b> ${ditemukan.keluhan || "-"}</p>
<p><b>Diagnosis:</b> ${ditemukan.diagnosis || "-"}</p>
<p><b>Tindakan:</b> ${ditemukan.tindakan || "-"}</p>
<p><b>Tanggal:</b> ${ditemukan.tanggal}</p>

</div>

`

}else{

hasil.innerHTML = "<p>Data WBP tidak ditemukan</p>"

}

}