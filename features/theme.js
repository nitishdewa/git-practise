// ============ THEME (feature/dark-mode branch) ============
window.Features = window.Features || {};

window.Features.theme = {
  template() {
    return `
      <h2>🌙 Dark Mode</h2>
      <p style="opacity:0.8;margin-bottom:15px;">Toggle karo!</p>
      <button id="themeBtn">Toggle Theme</button>
    `;
  },
  init(card) {
    const btn = card.querySelector("#themeBtn");
    btn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      btn.textContent = document.body.classList.contains("dark")
        ? "☀️ Light Mode" : "🌙 Dark Mode";
    });
  },
};