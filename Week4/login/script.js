const screens = document.querySelectorAll(".screen");

const show = (id) => {
  screens.forEach((s) => {
    s.classList.toggle("hidden", s.id !== id);
  });
};

const requestedScreen = new URLSearchParams(window.location.search).get("mode");
show(requestedScreen === "login" ? "login" : "register");

document.addEventListener("click", (e) => {
  const id = e.target.id;
  if (id === "toLogin") {
    e.preventDefault();
    show("login");
  }
  if (id === "toRegister") {
    e.preventDefault();
    show("register");
  }
  // CHANGED: clear the session on logout
  if (id === "logout") {
    localStorage.removeItem("currentUser");
    show("login");
  }
});

const regForm = document.querySelector("#regForm");
const regMsg = document.querySelector("#regMsg");

const getUsers = () => {
  const raw = localStorage.getItem("users");
  return JSON.parse(raw) ?? [];
};

regForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = regForm.elements;
  try {
    // CHANGED: fixed the broken "< 8" check
    if (f.password.value.length < 8)
      throw new Error("Password too short");
    if (f.password.value !== f.confirm.value)
      throw new Error("Passwords do not match");
    const email = f.email.value.trim().toLowerCase();
    const users = getUsers();
    if (users.some((u) => u.email === email))
      throw new Error("Email already used");
    users.push({
      name: f.name.value,
      email,
      password: f.password.value,
    });
    localStorage.setItem("users", JSON.stringify(users));
    regForm.reset();
    regMsg.textContent = "";
    show("login");
  } catch (error) {
    regMsg.textContent = error.message;
  }
});

const logForm = document.querySelector("#logForm");
const logMsg = document.querySelector("#logMsg");

logForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = logForm.elements;
  const mail = f.email.value.trim().toLowerCase();
  const user = getUsers().find((u) => u.email === mail);
  if (user?.password === f.password.value) {
    // CHANGED: save who logged in, then go to the index
    localStorage.setItem(
      "currentUser",
      JSON.stringify({ name: user.name, email: user.email })
    );
    window.location.href = "../index.html";
  } else {
    logMsg.textContent = "Wrong email or password";
  }
});

document.querySelectorAll("[data-password-toggle]").forEach((button) => {
  const input = button.parentElement.querySelector("input");
  const updateVisibility = () => {
    button.hidden = input.value.length === 0;
    if (button.hidden && input.type === "text") {
      input.type = "password";
      button.setAttribute("aria-pressed", "false");
      button.setAttribute("aria-label", "Show password");
    }
  };
  input.addEventListener("input", updateVisibility);
  updateVisibility();

  button.addEventListener("click", () => {
    const showPassword = input.type === "password";
    input.type = showPassword ? "text" : "password";
    button.setAttribute("aria-pressed", String(showPassword));
    button.setAttribute(
      "aria-label",
      showPassword ? "Hide password" : "Show password"
    );
  });
});

// theme toggle
const root = document.documentElement;
const toggle = document.querySelector("#themeToggle");

const setTheme = (name) => {
  const dark = name === "dark";
  root.dataset.theme = name;
  toggle.textContent = dark ? "Light" : "Dark";
  localStorage.setItem("theme", name);
};
const systemDark = matchMedia("(prefers-color-scheme: dark)").matches;
const saved = localStorage.getItem("theme");
setTheme(saved ?? (systemDark ? "dark" : "light"));

toggle.addEventListener("click", () => {
  const dark = root.dataset.theme === "dark";
  setTheme(dark ? "light" : "dark");
});

// Return directly to the homepage without showing its loading screen.
document.querySelectorAll(".back-home").forEach((link) => {
  link.addEventListener("click", () => {
    sessionStorage.setItem("skipHomeLoader", "1");
  });
});