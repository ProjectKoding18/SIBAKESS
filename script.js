// ================= LOGIN =================
function loginPetugas() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  fetch("http://localhost:3000/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ username, password })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      localStorage.setItem("user", JSON.stringify(data.user));
      alert("Login berhasil ✅");
      window.location.href = "dashboard.html";
    } else {
      alert("Username atau password salah ❌");
    }
  });
}


// ================= CEK LOGIN (PROTEK HALAMAN) =================
function cekLogin() {
  const user = localStorage.getItem("user");

  if (!user) {
    alert("Silakan login dulu!");
    window.location.href = "login.html";
  }
}


// ================= TAMPILKAN NAMA USER =================
function tampilkanUser() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user) {
    const el = document.getElementById("namaPetugas");
    if (el) {
      el.innerText = "Halo, " + user.username;
    }
  }
}


// ================= LOGOUT =================
function logout() {
  localStorage.removeItem("user");
  alert("Berhasil logout 👋");
  window.location.href = "login.html";
}