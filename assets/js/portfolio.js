(() => {
  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const key = "portfolio-theme";
  let preference;

  try {
    preference = localStorage.getItem(key);
  } catch {
    // Theme selection still works when storage is unavailable.
  }

  function updateTheme() {
    const dark = preference ? preference === "dark" : systemTheme.matches;
    root.dataset.theme = dark ? "dark" : "light";
    toggle?.setAttribute("aria-pressed", String(dark));
    const icon = toggle?.querySelector("span");
    icon?.classList.toggle("fa-moon", !dark);
    icon?.classList.toggle("fa-sun", dark);
  }

  toggle?.addEventListener("click", () => {
    preference = root.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(key, preference);
    } catch {
      // Retain the selected theme for this page.
    }
    updateTheme();
  });
  systemTheme.addEventListener("change", updateTheme);
  updateTheme();
  if (toggle) toggle.hidden = false;
})();
