/* app.js — autentikasi demo untuk login-telkom.
 *
 * 100% native (tanpa framework/backend). Akun & sesi disimpan di Web Storage
 * browser, jadi login beneran berfungsi: daftar, masuk, sesi bertahan, keluar.
 *
 * CATATAN: ini demo edukasi, bukan sistem keamanan sungguhan.
 * Helper yang dipakai halaman dashboard diekspos lewat window.TelkomLab.
 */
(function () {
  "use strict";

  var USERS_KEY = "telkomlab.users";
  var SESSION_KEY = "telkomlab.session";

  /* ---------- Utilitas penyimpanan ---------- */

  function readJSON(storage, key, fallback) {
    try {
      var raw = storage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJSON(storage, key, value) {
    try {
      storage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  /* ---------- Hash password (demo, bukan kriptografi aman) ---------- */

  function hash(str) {
    var h1 = 0xdeadbeef ^ str.length;
    var h2 = 0x41c6ce57 ^ str.length;
    for (var i = 0; i < str.length; i++) {
      var ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 =
      Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^
      Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 =
      Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^
      Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
  }

  /* ---------- Data user ---------- */

  function getUsers() {
    var users = readJSON(localStorage, USERS_KEY, null);
    if (!Array.isArray(users) || users.length === 0) {
      users = [
        {
          name: "Demo User",
          email: "demo@telkom-digiup.id",
          pass: hash("demo1234"),
          createdAt: Date.now(),
        },
      ];
      writeJSON(localStorage, USERS_KEY, users);
    }
    return users;
  }

  function saveUsers(users) {
    return writeJSON(localStorage, USERS_KEY, users);
  }

  function findUser(users, email) {
    var key = String(email).trim().toLowerCase();
    for (var i = 0; i < users.length; i++) {
      if (users[i].email === key) return users[i];
    }
    return null;
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
  }

  /* ---------- Sesi ---------- */

  function saveSession(session, remember) {
    if (remember) {
      writeJSON(localStorage, SESSION_KEY, session);
      try {
        sessionStorage.removeItem(SESSION_KEY);
      } catch (e) {}
    } else {
      writeJSON(sessionStorage, SESSION_KEY, session);
      try {
        localStorage.removeItem(SESSION_KEY);
      } catch (e) {}
    }
  }

  function getSession() {
    return (
      readJSON(sessionStorage, SESSION_KEY, null) ||
      readJSON(localStorage, SESSION_KEY, null)
    );
  }

  function clearSession() {
    try {
      sessionStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(SESSION_KEY);
    } catch (e) {}
  }

  /* ---------- Helper UI ---------- */

  function setMsg(el, text, type) {
    if (!el) return;
    if (!text) {
      el.className = "form-msg";
      el.textContent = "";
      return;
    }
    el.className = "form-msg is-" + type;
    el.textContent = text;
  }

  function bindPasswordToggles(root) {
    var buttons = root.querySelectorAll("[data-toggle]");
    Array.prototype.forEach.call(buttons, function (btn) {
      btn.addEventListener("click", function () {
        var input = document.getElementById(btn.getAttribute("data-toggle"));
        if (!input) return;
        var show = input.type === "password";
        input.type = show ? "text" : "password";
        btn.textContent = show ? "Sembunyi" : "Lihat";
        btn.setAttribute(
          "aria-label",
          show ? "Sembunyikan password" : "Tampilkan password"
        );
      });
    });
  }

  function formatDate(ts) {
    return new Date(ts).toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  /* ---------- API bersama untuk dashboard ---------- */

  window.TelkomLab = {
    USERS_KEY: USERS_KEY,
    SESSION_KEY: SESSION_KEY,
    hash: hash,
    getUsers: getUsers,
    saveUsers: saveUsers,
    findUser: findUser,
    isValidEmail: isValidEmail,
    getSession: getSession,
    saveSession: saveSession,
    clearSession: clearSession,
    formatDate: formatDate,
    setMsg: setMsg,
    bindPasswordToggles: bindPasswordToggles,
    readJSON: function (key, fallback) {
      return readJSON(localStorage, key, fallback);
    },
    writeJSON: function (key, value) {
      return writeJSON(localStorage, key, value);
    },
  };

  /* ---------- Halaman login ---------- */

  function initLogin() {
    getUsers(); // pastikan akun demo sudah ter-seed

    var loginForm = document.getElementById("login-form");
    var registerForm = document.getElementById("register-form");
    var loginMsg = document.getElementById("login-msg");
    var registerMsg = document.getElementById("register-msg");
    var title = document.querySelector("[data-title]");
    var subtitle = document.querySelector("[data-subtitle]");
    var switchText = document.querySelector("[data-switch-text]");
    var switchLink = document.querySelector("[data-switch]");

    bindPasswordToggles(document);

    /* Beralih antara form masuk & daftar */
    var showingRegister = false;
    switchLink.addEventListener("click", function (e) {
      e.preventDefault();
      showingRegister = !showingRegister;

      loginForm.hidden = showingRegister;
      registerForm.hidden = !showingRegister;

      if (showingRegister) {
        title.textContent = "Buat akun baru";
        subtitle.textContent = "Daftar dulu, gratis dan langsung bisa masuk.";
        switchText.textContent = "Sudah punya akun?";
        switchLink.textContent = "Masuk";
      } else {
        title.textContent = "Masuk ke akunmu";
        subtitle.textContent = "Gunakan email dan password untuk melanjutkan.";
        switchText.textContent = "Belum punya akun?";
        switchLink.textContent = "Daftar";
      }

      setMsg(loginMsg, "", "error");
      setMsg(registerMsg, "", "error");
    });

    /* ---- Submit: masuk ---- */
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      setMsg(loginMsg, "", "error");

      var email = document.getElementById("login-email").value.trim();
      var password = document.getElementById("login-password").value;
      var remember = document.getElementById("remember").checked;

      if (!email || !password) {
        setMsg(loginMsg, "Email dan password wajib diisi.", "error");
        return;
      }
      if (!isValidEmail(email)) {
        setMsg(loginMsg, "Format email tidak valid.", "error");
        return;
      }

      var user = findUser(getUsers(), email);
      if (!user || user.pass !== hash(password)) {
        setMsg(loginMsg, "Email atau password salah.", "error");
        return;
      }

      setMsg(loginMsg, "Berhasil masuk. Mengalihkan...", "success");
      saveSession(
        { name: user.name, email: user.email, at: Date.now() },
        remember
      );

      window.setTimeout(function () {
        window.location.href = "dashboard.html";
      }, 650);
    });

    /* ---- Submit: daftar ---- */
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      setMsg(registerMsg, "", "error");

      var name = document.getElementById("reg-name").value.trim();
      var email = document.getElementById("reg-email").value.trim();
      var password = document.getElementById("reg-password").value;
      var confirm = document.getElementById("reg-confirm").value;

      if (name.length < 2) {
        setMsg(registerMsg, "Nama minimal 2 karakter.", "error");
        return;
      }
      if (!isValidEmail(email)) {
        setMsg(registerMsg, "Format email tidak valid.", "error");
        return;
      }
      if (password.length < 8) {
        setMsg(registerMsg, "Password minimal 8 karakter.", "error");
        return;
      }
      if (password !== confirm) {
        setMsg(registerMsg, "Konfirmasi password tidak cocok.", "error");
        return;
      }

      var users = getUsers();
      if (findUser(users, email)) {
        setMsg(registerMsg, "Email ini sudah terdaftar. Coba masuk.", "error");
        return;
      }

      users.push({
        name: name,
        email: email.toLowerCase(),
        pass: hash(password),
        createdAt: Date.now(),
      });
      saveUsers(users);

      setMsg(registerMsg, "Akun dibuat. Mengalihkan ke dashboard...", "success");
      saveSession(
        { name: name, email: email.toLowerCase(), at: Date.now() },
        false
      );

      window.setTimeout(function () {
        window.location.href = "dashboard.html";
      }, 700);
    });

    /* ---- Lupa password ---- */
    document.getElementById("forgot").addEventListener("click", function (e) {
      e.preventDefault();
      setMsg(loginMsg, "", "error");

      var email = document.getElementById("login-email").value.trim();
      if (!isValidEmail(email)) {
        setMsg(
          loginMsg,
          'Isi email akunmu dulu, lalu klik "Lupa password".',
          "error"
        );
        return;
      }

      var users = getUsers();
      var user = findUser(users, email);
      if (!user) {
        setMsg(loginMsg, "Email tersebut belum terdaftar.", "error");
        return;
      }

      var next = window.prompt(
        "Masukkan password baru untuk " + user.email + " (minimal 8 karakter):"
      );
      if (next === null) return;
      if (next.length < 8) {
        setMsg(loginMsg, "Password baru minimal 8 karakter.", "error");
        return;
      }

      user.pass = hash(next);
      saveUsers(users);
      setMsg(loginMsg, "Password diperbarui. Silakan masuk.", "success");
    });
  }

  /* ---------- Bootstrap ---------- */

  document.addEventListener("DOMContentLoaded", function () {
    if (document.body.getAttribute("data-page") === "login") initLogin();
  });
})();
