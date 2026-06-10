const CREDS_KEY   = "autoexplorer_creds";
const SESSION_KEY = "autoexplorer_session";

const DEFAULT_USER = "admin";
const DEFAULT_PASS = "admin123";

// If already logged in, skip the login page entirely
if (localStorage.getItem(SESSION_KEY)) {
  location.replace("admin.html");
}

function getStoredCreds() {
  const raw = localStorage.getItem(CREDS_KEY);
  if (raw) return JSON.parse(raw);
  return { username: DEFAULT_USER, password: DEFAULT_PASS };
}

function handleLogin(e) {
  e.preventDefault();

  const userInput = document.getElementById("lUser").value.trim();
  const passInput = document.getElementById("lPass").value;
  const errorEl   = document.getElementById("loginError");
  const btn       = document.getElementById("signinBtn");
  const card      = document.querySelector(".login-card");

  errorEl.textContent = "";
  document.getElementById("lUser").classList.remove("invalid");
  document.getElementById("lPass").classList.remove("invalid");

  if (!userInput || !passInput) {
    if (!userInput) document.getElementById("lUser").classList.add("invalid");
    if (!passInput) document.getElementById("lPass").classList.add("invalid");
    errorEl.textContent = "Please enter both username and password.";
    return;
  }

  const creds = getStoredCreds();

  if (userInput === creds.username && passInput === creds.password) {
    btn.textContent = "Signing in…";
    btn.disabled    = true;
    localStorage.setItem(SESSION_KEY, JSON.stringify({ loggedIn: true }));
    setTimeout(() => location.replace("admin.html"), 300);
  } else {
    errorEl.textContent = "Incorrect username or password.";
    document.getElementById("lPass").value = "";
    document.getElementById("lUser").classList.add("invalid");
    document.getElementById("lPass").classList.add("invalid");
    // Shake the card
    card.classList.remove("shake");
    void card.offsetWidth; // force reflow to restart animation
    card.classList.add("shake");
    card.addEventListener("animationend", () => card.classList.remove("shake"), { once: true });
  }
}

function togglePassword() {
  const input   = document.getElementById("lPass");
  const icon    = document.getElementById("eyeIcon");
  const showing = input.type === "text";
  input.type    = showing ? "password" : "text";
  icon.textContent = showing ? "👁" : "🙈";
}
