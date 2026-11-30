(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem("jl-theme");
  const theme =
    saved ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  root.dataset.theme = theme;

  window.setTheme = function (nextTheme) {
    root.dataset.theme = nextTheme;
    localStorage.setItem("jl-theme", nextTheme);
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.setAttribute("aria-label", `Switch to ${nextTheme === "dark" ? "light" : "dark"} mode`);
      const icon = button.querySelector("[data-theme-icon]");
      if (icon) icon.setAttribute("data-lucide", nextTheme === "dark" ? "sun" : "moon");
    });
    if (window.lucide) lucide.createIcons();
  };

  window.toggleTheme = function () {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  };
})();
