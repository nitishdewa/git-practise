// ============ COUNTER (feature/counter branch) ============
window.Features = window.Features || {};

window.Features.counter = {
  template() {
    return `
      <h2>🔢 Counter</h2>
      <p id="counterVal" style="font-size:2.5rem;font-weight:bold;margin:10px 0 15px;">0</p>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
        <button id="decBtn">-</button>
        <button id="incBtn">+</button>
        <button id="resetBtn">Reset</button>
      </div>
    `;
  },
  init(card) {
    let count = 0;
    const val = card.querySelector("#counterVal");
    const update = () => (val.textContent = count);
    card.querySelector("#incBtn").onclick = () => { count++; update(); };
    card.querySelector("#decBtn").onclick = () => { count--; update(); };
    card.querySelector("#resetBtn").onclick = () => { count = 0; update(); };
  },
};