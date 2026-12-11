// ============ QUOTE (feature/quote branch) ============
window.Features = window.Features || {};

window.Features.quote = {
  template() {
    return `
      <h2>💬 Random Quote</h2>
      <p id="quoteText" style="font-style:italic;min-height:60px;line-height:1.4;">
        "Code karo, commit karo, push karo!"
      </p>
      <button id="quoteBtn">New Quote</button>
    `;
  },
  init(card) {
    const quotes = [
      "Code karo, commit karo, push karo!",
      "Har bug ek naya seekhne ka mauka hai.",
      "Branch banao, feature banao, merge karo!",
      "Small commits, big dreams.",
      "Conflict resolve karna bhi ek art hai.",
    ];
    const el = card.querySelector("#quoteText");
    card.querySelector("#quoteBtn").addEventListener("click", () => {
      let r;
      do { r = quotes[Math.floor(Math.random() * quotes.length)]; }
      while (r === el.textContent.replace(/"/g, ""));
      el.textContent = `"${r}"`;
    });
  },
};