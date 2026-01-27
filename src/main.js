// Display dark mode
function displayDarkMode(event) {
  event.preventDefault();

  let body = document.querySelector("body");
  body.classList.toggle("dark-mode");
  let darkMode = document.querySelector("#dark-mode");
  if (!body.classList.contains("dark-mode")) {
    darkMode.innerHTML = `<span class="theme">🌙</span>`;
    localStorage.setItem("theme", "light");
  } else {
    darkMode.innerHTML = `<span class="theme">☀️</span>`;

    // Save theme preference to localStorage
    localStorage.setItem("theme", "dark");
  }
}

// Check for saved theme in localStorage
let savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  let body = document.querySelector("body");
  body.classList.add("dark-mode");
  let darkMode = document.querySelector("#dark-mode");
  darkMode.innerHTML = `<span class="theme">☀️</span>`;
}

let darkMode = document.querySelector("#dark-mode");
darkMode.addEventListener("click", displayDarkMode);
