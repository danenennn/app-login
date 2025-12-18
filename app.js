// ===== Helpers =====
const $ = (sel) => document.querySelector(sel);

function toast(msg, ok = true) {
  const el = $("#toast");
  el.textContent = msg;
  el.style.borderColor = ok ? "rgba(34,197,94,.55)" : "rgba(239,68,68,.55)";
  el.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

function loadUsers() {
  return JSON.parse(localStorage.getItem("users") || "[]");
}
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}
function setSession(email) {
  localStorage.setItem("session", JSON.stringify({ email, at: Date.now() }));
}
function getSession() {
  return JSON.parse(localStorage.getItem("session") || "null");
}

// ===== Tabs =====
document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// ===== Register =====
$("#registerForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const name = $("#regName").value.trim();
  const email = $("#regEmail").value.trim().toLowerCase();
  const password = $("#regPassword").value;

  const users = loadUsers();
  const exists = users.some(u => u.email === email);
  if (exists) return toast("Email sudah terdaftar. Silakan login.", false);

  users.push({ name, email, password }); // demo only (password plain)
  saveUsers(users);

  toast("Akun berhasil dibuat. Silakan login ✅", true);

  // pindah ke tab login
  document.querySelector('.tab[data-tab="login"]').click();
  $("#loginEmail").value = email;
  $("#loginPassword").value = "";
});

// ===== Login =====
$("#loginForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const email = $("#loginEmail").value.trim().toLowerCase();
  const password = $("#loginPassword").value;

  const users = loadUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return toast("Email / password salah.", false);

  setSession(email);
  toast("Login sukses! Mengarah ke dashboard…", true);

  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 700);
});

// ===== Reset Password =====
$("#resetForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const email = $("#resetEmail").value.trim().toLowerCase();
  const newPass = $("#resetNewPassword").value;

  const users = loadUsers();
  const idx = users.findIndex(u => u.email === email);
  if (idx === -1) return toast("Email tidak ditemukan.", false);

  users[idx].password = newPass;
  saveUsers(users);

  toast("Password berhasil direset ✅ Silakan login.", true);

  document.querySelector('.tab[data-tab="login"]').click();
  $("#loginEmail").value = email;
  $("#loginPassword").value = "";
});

// ===== Auto-redirect if already logged in =====
const session = getSession();
if (session?.email && window.location.pathname.endsWith("index.html")) {
  // optional: comment out kalau tidak mau auto redirect
}
