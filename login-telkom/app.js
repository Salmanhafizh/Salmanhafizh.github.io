/* app.js — demo authentication for login-telkom.
 *
 * 100% native (no external frameworks or backend). User accounts & session
 * are preserved in browser Web Storage (sign in, register, persistent session, sign out).
 *
 * NOTE: Educational demo purposes only, not production cryptography.
 * Shared helpers are exposed via window.TelkomLab.
 */
(function () {
  "use strict";

  var USERS_KEY = "telkomlab.users";
  var SESSION_KEY = "telkomlab.session";

  /* ---------- Storage Utilities ---------- */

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

  /* ---------- Password Hashing (Demo only, non-cryptographic) ---------- */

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

  /* ---------- User Data Management ---------- */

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

  /* ---------- Session Management ---------- */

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

  /* ---------- UI Helpers ---------- */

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
        btn.textContent = show ? "Hide" : "Show";
        btn.setAttribute(
          "aria-label",
          show ? "Hide password" : "Show password"
        );
      });
    });
  }

  function formatDate(ts) {
    return new Date(ts).toLocaleString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  /* ---------- Shared API for Dashboard ---------- */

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

  /* ---------- Login Page Logic ---------- */

  function initLogin() {
    getUsers(); // seed demo account if needed

    var loginForm = document.getElementById("login-form");
    var registerForm = document.getElementById("register-form");
    var loginMsg = document.getElementById("login-msg");
    var registerMsg = document.getElementById("register-msg");
    var title = document.querySelector("[data-title]");
    var subtitle = document.querySelector("[data-subtitle]");
    var switchText = document.querySelector("[data-switch-text]");
    var switchLink = document.querySelector("[data-switch]");

    bindPasswordToggles(document);

    /* Toggle between sign in and register forms */
    var showingRegister = false;
    switchLink.addEventListener("click", function (e) {
      e.preventDefault();
      showingRegister = !showingRegister;

      loginForm.hidden = showingRegister;
      registerForm.hidden = !showingRegister;

      if (showingRegister) {
        title.textContent = "Create an account";
        subtitle.textContent = "Register now — quick and completely free.";
        switchText.textContent = "Already have an account?";
        switchLink.textContent = "Sign In";
      } else {
        title.textContent = "Sign in to your account";
        subtitle.textContent = "Use your email and password to proceed.";
        switchText.textContent = "Don't have an account?";
        switchLink.textContent = "Sign Up";
      }

      setMsg(loginMsg, "", "error");
      setMsg(registerMsg, "", "error");
    });

    /* ---- Submit: Sign In ---- */
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      setMsg(loginMsg, "", "error");

      var email = document.getElementById("login-email").value.trim();
      var password = document.getElementById("login-password").value;
      var remember = document.getElementById("remember").checked;

      if (!email || !password) {
        setMsg(loginMsg, "Email and password are required.", "error");
        return;
      }
      if (!isValidEmail(email)) {
        setMsg(loginMsg, "Invalid email address format.", "error");
        return;
      }

      var user = findUser(getUsers(), email);
      if (!user || user.pass !== hash(password)) {
        setMsg(loginMsg, "Incorrect email or password.", "error");
        return;
      }

      setMsg(loginMsg, "Signed in successfully. Redirecting...", "success");
      saveSession(
        { name: user.name, email: user.email, at: Date.now() },
        remember
      );

      window.setTimeout(function () {
        window.location.href = "dashboard.html";
      }, 650);
    });

    /* ---- Submit: Register ---- */
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      setMsg(registerMsg, "", "error");

      var name = document.getElementById("reg-name").value.trim();
      var email = document.getElementById("reg-email").value.trim();
      var password = document.getElementById("reg-password").value;
      var confirm = document.getElementById("reg-confirm").value;

      if (name.length < 2) {
        setMsg(registerMsg, "Name must be at least 2 characters.", "error");
        return;
      }
      if (!isValidEmail(email)) {
        setMsg(registerMsg, "Invalid email address format.", "error");
        return;
      }
      if (password.length < 8) {
        setMsg(registerMsg, "Password must be at least 8 characters.", "error");
        return;
      }
      if (password !== confirm) {
        setMsg(registerMsg, "Password confirmation does not match.", "error");
        return;
      }

      var users = getUsers();
      if (findUser(users, email)) {
        setMsg(registerMsg, "This email is already registered. Please sign in.", "error");
        return;
      }

      users.push({
        name: name,
        email: email.toLowerCase(),
        pass: hash(password),
        createdAt: Date.now(),
      });
      saveUsers(users);

      setMsg(registerMsg, "Account created! Redirecting to dashboard...", "success");
      saveSession(
        { name: name, email: email.toLowerCase(), at: Date.now() },
        false
      );

      window.setTimeout(function () {
        window.location.href = "dashboard.html";
      }, 700);
    });

    /* ---- Forgot Password ---- */
    document.getElementById("forgot").addEventListener("click", function (e) {
      e.preventDefault();
      setMsg(loginMsg, "", "error");

      var email = document.getElementById("login-email").value.trim();
      if (!isValidEmail(email)) {
        setMsg(
          loginMsg,
          'Please enter your email first, then click "Forgot password?".',
          "error"
        );
        return;
      }

      var users = getUsers();
      var user = findUser(users, email);
      if (!user) {
        setMsg(loginMsg, "No account found with that email address.", "error");
        return;
      }

      var next = window.prompt(
        "Enter a new password for " + user.email + " (minimum 8 characters):"
      );
      if (next === null) return;
      if (next.length < 8) {
        setMsg(loginMsg, "New password must be at least 8 characters.", "error");
        return;
      }

      user.pass = hash(next);
      saveUsers(users);
      setMsg(loginMsg, "Password updated successfully. Please sign in.", "success");
    });
  }

  /* ---------- Bootstrap ---------- */

  document.addEventListener("DOMContentLoaded", function () {
    if (document.body.getAttribute("data-page") === "login") initLogin();
  });
})();