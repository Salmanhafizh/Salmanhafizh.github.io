/* dashboard.js — dashboard logic for login-telkom.
 *
 * Relies on window.TelkomLab provided by app.js.
 * Tasks & activity log are stored per-user in localStorage.
 */
(function () {
  "use strict";

  var T = window.TelkomLab;
  var session = T && T.getSession();

  // Not signed in -> redirect to login page.
  if (!session) {
    window.location.replace("index.html");
    return;
  }

  var TASKS_KEY = "telkomlab.tasks." + session.email;
  var ACTIVITY_KEY = "telkomlab.activity." + session.email;

  var VIEW_META = {
    overview: { title: "Overview", sub: "Overview of your account activity." },
    tasks: { title: "Tasks", sub: "Manage your personal task list." },
    settings: { title: "Settings", sub: "Manage your profile and account security." },
  };

  var state = {
    tasks: T.readJSON(TASKS_KEY, []),
    activity: T.readJSON(ACTIVITY_KEY, []),
    filter: "all",
    view: "overview",
  };

  function saveTasks() {
    T.writeJSON(TASKS_KEY, state.tasks);
  }

  function saveActivity() {
    T.writeJSON(ACTIVITY_KEY, state.activity);
  }

  function logActivity(text) {
    state.activity.unshift({ text: text, at: Date.now() });
    state.activity = state.activity.slice(0, 12);
    saveActivity();
    renderActivity();
  }

  function initials(name) {
    var parts = String(name || "?").trim().split(/\s+/);
    var first = parts[0] ? parts[0][0] : "?";
    var last = parts.length > 1 ? parts[parts.length - 1][0] : "";
    return (first + last).toUpperCase();
  }

  function relativeTime(ts) {
    var diff = Math.floor((Date.now() - ts) / 1000);
    if (diff < 60) return "just now";
    if (diff < 3600) return Math.floor(diff / 60) + "m ago";
    if (diff < 86400) return Math.floor(diff / 3600) + "h ago";
    return Math.floor(diff / 86400) + "d ago";
  }

  /* ---------- Render ---------- */

  function renderUser() {
    setText("[data-user-name]", session.name || "—");
    setText("[data-user-email]", session.email || "—");
    setText("[data-user-first]", (session.name || "").split(/\s+/)[0] || "—");
    var avatar = document.querySelector("[data-avatar]");
    if (avatar) avatar.textContent = initials(session.name);

    var nameInput = document.querySelector("[data-profile-name]");
    var emailInput = document.querySelector("[data-profile-email]");
    if (nameInput) nameInput.value = session.name || "";
    if (emailInput) emailInput.value = session.email || "";
  }

  function renderStats() {
    var total = state.tasks.length;
    var done = state.tasks.filter(function (t) {
      return t.done;
    }).length;
    var open = total - done;
    var percent = total ? Math.round((done / total) * 100) : 0;

    setText("[data-stat-total]", total);
    setText("[data-stat-done]", done);
    setText("[data-stat-open]", open);
    setText("[data-stat-progress]", percent + "%");

    var bar = document.querySelector("[data-progress-bar]");
    if (bar) bar.style.width = percent + "%";
  }

  function renderTasks() {
    var list = document.querySelector("[data-task-list]");
    var empty = document.querySelector("[data-task-empty]");
    if (!list) return;

    list.textContent = "";

    var visible = state.tasks.filter(function (task) {
      if (state.filter === "open") return !task.done;
      if (state.filter === "done") return task.done;
      return true;
    });

    if (empty) empty.hidden = visible.length > 0;
    if (visible.length === 0) return;

    visible.forEach(function (task) {
      var li = document.createElement("li");
      li.className = "task-item" + (task.done ? " done" : "");

      var check = document.createElement("input");
      check.type = "checkbox";
      check.checked = !!task.done;
      check.setAttribute("aria-label", "Mark task as completed");
      check.addEventListener("change", function () {
        task.done = check.checked;
        saveTasks();
        logActivity(
          (task.done ? "Completed" : "Reopened") + ' task "' + task.text + '"'
        );
        renderStats();
        renderTasks();
      });

      var span = document.createElement("span");
      span.className = "task-text";
      span.textContent = task.text;

      var del = document.createElement("button");
      del.type = "button";
      del.className = "task-del";
      del.textContent = "Delete";
      del.addEventListener("click", function () {
        state.tasks = state.tasks.filter(function (t) {
          return t.id !== task.id;
        });
        saveTasks();
        logActivity('Deleted task "' + task.text + '"');
        renderStats();
        renderTasks();
      });

      li.appendChild(check);
      li.appendChild(span);
      li.appendChild(del);
      list.appendChild(li);
    });
  }

  function renderActivity() {
    var list = document.querySelector("[data-activity]");
    if (!list) return;
    list.textContent = "";

    if (state.activity.length === 0) {
      var li = document.createElement("li");
      li.className = "activity-empty";
      li.textContent = "No recent activity recorded.";
      list.appendChild(li);
      return;
    }

    state.activity.forEach(function (item) {
      var li = document.createElement("li");
      var text = document.createElement("span");
      text.textContent = item.text;
      var time = document.createElement("time");
      time.textContent = relativeTime(item.at);
      li.appendChild(text);
      li.appendChild(time);
      list.appendChild(li);
    });
  }

  function setText(selector, value) {
    var el = document.querySelector(selector);
    if (el) el.textContent = String(value);
  }

  /* ---------- View Navigation ---------- */

  function switchView(name) {
    if (!VIEW_META[name]) return;
    state.view = name;

    var panels = document.querySelectorAll("[data-view-panel]");
    Array.prototype.forEach.call(panels, function (panel) {
      panel.classList.toggle(
        "is-active",
        panel.getAttribute("data-view-panel") === name
      );
    });

    var items = document.querySelectorAll("[data-view]");
    Array.prototype.forEach.call(items, function (item) {
      item.classList.toggle("is-active", item.getAttribute("data-view") === name);
    });

    setText("[data-view-title]", VIEW_META[name].title);
    setText("[data-view-sub]", VIEW_META[name].sub);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------- Actions ---------- */

  function addTask(text) {
    text = String(text).trim();
    if (!text) return;
    state.tasks.unshift({
      id: "t" + Date.now() + Math.random().toString(16).slice(2, 6),
      text: text,
      done: false,
      at: Date.now(),
    });
    saveTasks();
    logActivity('Added task "' + text + '"');
    renderStats();
    renderTasks();
  }

  function updateProfile(name) {
    name = String(name).trim();
    var msg = document.querySelector("[data-profile-msg]");
    if (name.length < 2) {
      T.setMsg(msg, "Name must be at least 2 characters.", "error");
      return;
    }

    var users = T.getUsers();
    var user = T.findUser(users, session.email);
    if (!user) {
      T.setMsg(msg, "Account not found.", "error");
      return;
    }

    user.name = name;
    T.saveUsers(users);

    session.name = name;
    T.saveSession(session, true);

    renderUser();
    T.setMsg(msg, "Profile updated successfully.", "success");
    logActivity("Updated profile name");
  }

  function changePassword(current, next, confirm) {
    var msg = document.querySelector("[data-password-msg]");
    var users = T.getUsers();
    var user = T.findUser(users, session.email);

    if (!user) {
      T.setMsg(msg, "Account not found.", "error");
      return;
    }
    if (user.pass !== T.hash(current)) {
      T.setMsg(msg, "Current password is incorrect.", "error");
      return;
    }
    if (next.length < 8) {
      T.setMsg(msg, "New password must be at least 8 characters.", "error");
      return;
    }
    if (next !== confirm) {
      T.setMsg(msg, "Password confirmation does not match.", "error");
      return;
    }

    user.pass = T.hash(next);
    T.saveUsers(users);

    var form = document.querySelector("[data-password-form]");
    if (form) form.reset();
    T.setMsg(msg, "Password updated successfully.", "success");
    logActivity("Changed account password");
  }

  function deleteAccount() {
    var sure = window.confirm(
      "Are you sure you want to delete your account (" +
        session.email +
        ")? All stored tasks and activity will be permanently lost."
    );
    if (!sure) return;

    var users = T.getUsers().filter(function (u) {
      return u.email !== session.email;
    });
    T.saveUsers(users);

    try {
      localStorage.removeItem(TASKS_KEY);
      localStorage.removeItem(ACTIVITY_KEY);
    } catch (e) {}

    T.clearSession();
    window.location.href = "index.html";
  }

  /* ---------- Event Bindings ---------- */

  function bind() {
    // Navigation
    var navItems = document.querySelectorAll("[data-view]");
    Array.prototype.forEach.call(navItems, function (item) {
      item.addEventListener("click", function () {
        switchView(item.getAttribute("data-view"));
      });
    });

    // Shortcuts in hero banner
    var gotoButtons = document.querySelectorAll("[data-goto]");
    Array.prototype.forEach.call(gotoButtons, function (btn) {
      btn.addEventListener("click", function () {
        switchView(btn.getAttribute("data-goto"));
      });
    });

    // Logout
    var logout = document.querySelector("[data-logout]");
    if (logout) {
      logout.addEventListener("click", function () {
        T.clearSession();
        window.location.href = "index.html";
      });
    }

    // Add task
    var taskForm = document.querySelector("[data-task-form]");
    if (taskForm) {
      taskForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var input = document.getElementById("task-input");
        addTask(input.value);
        input.value = "";
        input.focus();
      });
    }

    // Task filters
    var chips = document.querySelectorAll(".chip[data-filter]");
    Array.prototype.forEach.call(chips, function (chip) {
      chip.addEventListener("click", function () {
        state.filter = chip.getAttribute("data-filter");
        Array.prototype.forEach.call(chips, function (c) {
          c.classList.toggle("is-active", c === chip);
        });
        renderTasks();
      });
    });

    // Clear activity
    var clearActivity = document.querySelector("[data-clear-activity]");
    if (clearActivity) {
      clearActivity.addEventListener("click", function () {
        state.activity = [];
        saveActivity();
        renderActivity();
      });
    }

    // Profile update
    var profileForm = document.querySelector("[data-profile-form]");
    if (profileForm) {
      profileForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var msg = document.querySelector("[data-profile-msg]");
        T.setMsg(msg, "", "error");
        updateProfile(document.querySelector("[data-profile-name]").value);
      });
    }

    // Password update
    var passwordForm = document.querySelector("[data-password-form]");
    if (passwordForm) {
      passwordForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var msg = document.querySelector("[data-password-msg]");
        T.setMsg(msg, "", "error");
        changePassword(
          document.querySelector("[data-cur-pass]").value,
          document.querySelector("[data-new-pass]").value,
          document.querySelector("[data-confirm-pass]").value
        );
      });
    }

    // Delete account
    var deleteBtn = document.querySelector("[data-delete-account]");
    if (deleteBtn) deleteBtn.addEventListener("click", deleteAccount);
  }

  /* ---------- Initialization ---------- */

  renderUser();
  renderStats();
  renderTasks();
  renderActivity();
  bind();
  switchView("overview");

  // Refresh relative timestamps every 30 seconds
  window.setInterval(renderActivity, 30000);
})();