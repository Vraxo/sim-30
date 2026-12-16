const THEMES = {
  "monokai-pro": { label: "Monokai Pro", nextLabel: "Midnight", pressed: true },
  midnight: { label: "Midnight", nextLabel: "Monokai Pro", pressed: false }
};

const root = document.documentElement;
const toggle = document.getElementById("themeToggle");
const label = document.getElementById("themeToggleLabel");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function readSavedTheme() {
  try {
    const saved = localStorage.getItem("sim30-theme");
    return saved in THEMES ? saved : "monokai-pro";
  } catch {
    return "monokai-pro";
  }
}

function applyTheme(theme, persist = true) {
  const selected = THEMES[theme] ? theme : "monokai-pro";
  const details = THEMES[selected];
  root.dataset.theme = selected;
  if (label) label.textContent = details.label;
  if (toggle) {
    toggle.setAttribute("aria-pressed", String(details.pressed));
    toggle.setAttribute("aria-label", `Current theme: ${details.label}. Switch to ${details.nextLabel}.`);
    toggle.title = `Switch to ${details.nextLabel}`;
  }
  if (themeMeta) themeMeta.content = selected === "monokai-pro" ? "#2d2a2e" : "#14161c";
  if (persist) {
    try { localStorage.setItem("sim30-theme", selected); }
    catch { /* The theme remains active for this page session. */ }
  }
  document.dispatchEvent(new CustomEvent("sim30:themechange", { detail: { theme: selected } }));
}

applyTheme(readSavedTheme(), false);
toggle?.addEventListener("click", () => {
  applyTheme(root.dataset.theme === "monokai-pro" ? "midnight" : "monokai-pro");
});
