// Display dark mode
function displayDarkMode() {
  let body = document.querySelector("body");
  body.classList.toggle("dark-mode");
  let darkMode = document.querySelector("#dark-mode");
  if (!body.classList.contains("dark-mode")) {
    darkMode.innerHTML = `<span class="theme">🌙</span>`;
  } else {
    darkMode.innerHTML = `<span class="theme">☀️</span>`;
  }
}

let darkMode = document.querySelector("#dark-mode");
darkMode.addEventListener("click", displayDarkMode);
