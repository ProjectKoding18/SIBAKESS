const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ================= KONEKSI MYSQL =================
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "sibakes"
});

db.connect(err => {
  if (err) {
    console.error("Koneksi gagal:", err);
    return;
  }
  console.log("MySQL Connected...");
});

// ================= TAMBAH DATA =================
app.post("/tambah", (req, res) => {
  const {
    nama,
    registrasi,
    keluhan,
    diagnosis,
    tindakan,
    tanggal,
    foto
  } = req.body;

  const sql = `
    INSERT INTO kegiatan 
    (nama, registrasi, keluhan, diagnosis, tindakan, tanggal, foto) 
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [nama, registrasi, keluhan, diagnosis, tindakan, tanggal, foto],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).send("Gagal simpan data");
      }
      res.send("Data berhasil disimpan");
    }
  );
});

// ================= AMBIL DATA =================
app.get("/data", (req, res) => {
  db.query("SELECT * FROM kegiatan ORDER BY id DESC", (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Gagal ambil data");
    }
    res.json(result);
  });
});

// ================= HAPUS DATA =================
app.delete("/hapus/:id", (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM kegiatan WHERE id = ?", [id], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Gagal hapus data");
    }
    res.send("Data berhasil dihapus");
  });
});

app.post("/login", (req, res) => {
    const { username, password } = req.body;

    const sql = "SELECT * FROM users WHERE username=? AND password=?";
    db.query(sql, [username, password], (err, result) => {
        if (err) throw err;

        if (result.length > 0) {
            res.json({ success: true, user: result[0] });
        } else {
            res.json({ success: false });
        }
    });
});
// ================= SERVER =================
app.listen(3000, () => {
  console.log("Server jalan di http://localhost:3000");
});