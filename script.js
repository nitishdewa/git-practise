// ============ CORE (main branch) ============
window.Features = window.Features || {};

const app = document.getElementById("app");

function renderFeatures() {
  app.innerHTML = "";
  const list = Object.values(window.Features);
  if (list.length === 0) {
    app.innerHTML = `<p class="loading">No features yet — branches merge karo! 🌿</p>`;
    return;
  }
  list.forEach((f) => {
    const card = document.createElement("section");
    card.className = "card";
    card.innerHTML = f.template();
    app.appendChild(card);
    if (f.init) f.init(card);
  });
}

// Feature scripts loader — jo file nahi mile use skip karo
const scripts = [
  "features/quote.js",
  "features/color.js",
  "features/counter.js",
  "features/theme.js",
];

let loaded = 0;
scripts.forEach((src) => {
  const s = document.createElement("script");
  s.src = src;
  s.onload = s.onerror = () => {
    loaded++;
    if (loaded === scripts.length) renderFeatures();
  };
  document.body.appendChild(s);
});

// Har branch pe ise change karo
document.getElementById("branchName").textContent = "feature/quote";