
// Theme Feature - Light / Dark Mode

function initTheme() {
  const savedTheme = localStorage.getItem("app-theme") || "light";

  document.body.setAttribute("data-theme", savedTheme);

  return `
    <section class="feature-card">
      <h2>🎨 Theme Settings</h2>
      <p>Choose your preferred website theme.</p>

      <div class="theme-options">
        <button onclick="changeTheme('light')">
          ☀️ Light Mode
        </button>

        <button onclick="changeTheme('dark')">
          🌙 Dark Mode
        </button>
      </div>

      <p id="themeStatus">Current Theme: ${savedTheme}</p>
    </section>
  `;
}

function changeTheme(theme) {
  document.body.setAttribute("data-theme", theme);

  localStorage.setItem("app-theme", theme);

  const status = document.getElementById("themeStatus");

  if (status) {
    status.textContent = `Current Theme: ${theme}`;
  }
}
