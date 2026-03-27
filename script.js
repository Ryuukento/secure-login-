// Helper: select elements safely
const $ = (selector) => document.querySelector(selector);

// Theme handling ------------------------------------------------------------
const THEME_KEY = "preferredTheme";

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
}

function initTheme() {
  // Load saved theme or default to light
  const saved = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(saved);
}

function initDashboardThemeToggle() {
  const themeToggle = $("#themeToggle");
  if (!themeToggle) return;

  themeToggle.textContent =
    document.body.classList.contains("dark")
      ? "Switch to Light Mode"
      : "Switch to Dark Mode";

  themeToggle.addEventListener("click", () => {
    const newTheme = document.body.classList.contains("dark")
      ? "light"
      : "dark";

    localStorage.setItem(THEME_KEY, newTheme);
    applyTheme(newTheme);

    themeToggle.textContent =
      newTheme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
  });
}

// Login validation ----------------------------------------------------------
function validateUsername(username) {
  // Username is valid only if it contains @ and ends with .com
  if (!username.includes("@") || !username.endsWith(".com")) {
    return "Username must contain @ and end with .com";
  }
  return "";
}

function validatePassword(password) {
  // Password must pass all rules before login is allowed
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[@#$%!]/.test(password);

  if (password.length < 8 || !hasNumber || !hasSpecial) {
    return "Password must be at least 8 characters and include a number and a special character";
  }
  return "";
}

function handleLogin() {
  const loginForm = $("#loginForm");
  if (!loginForm) return;

  // If already logged in, prevent returning to login page manually.
  if (sessionStorage.getItem("loggedIn") === "true") {
    window.location.href = "dashboard.html";
    return;
  }

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = $("#username").value.trim();
    const password = $("#password").value;

    // Clear old errors
    $("#usernameError").textContent = "";
    $("#passwordError").textContent = "";

    // Validate inputs
    const usernameError = validateUsername(username);
    const passwordError = validatePassword(password);

    if (usernameError) $("#usernameError").textContent = usernameError;
    if (passwordError) $("#passwordError").textContent = passwordError;

    // If no errors, log in and redirect
    if (!usernameError && !passwordError) {
      // Save login session and username for dashboard display
      sessionStorage.setItem("loggedIn", "true");
      sessionStorage.setItem("username", username);
      window.location.href = "dashboard.html";
    }
  });
}

// Dashboard authorization ---------------------------------------------------
function handleDashboard() {
  const display = $("#displayUsername");
  if (!display) return;

  // Redirect if not logged in
  const isLoggedIn = sessionStorage.getItem("loggedIn") === "true";
  if (!isLoggedIn) {
    window.location.href = "login.html";
    return;
  }

  // Show username
  display.textContent = sessionStorage.getItem("username") || "Unknown User";

  // Logout button
  const logoutBtn = $("#logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      sessionStorage.clear();
      window.location.href = "login.html";
    });
  }

  // Theme switcher exists only on dashboard.
  initDashboardThemeToggle();
}

// Init ----------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  handleLogin();
  handleDashboard();
});
