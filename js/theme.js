(function () {
  const storageKey = "portfolio-theme";
  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");
  const icon = toggle ? toggle.querySelector("i") : null;

  function applyTheme(theme) {
    const isDark = theme === "dark";
    root.dataset.theme = theme;

    if (toggle) {
      toggle.setAttribute(
        "aria-label",
        isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
      );
      toggle.title = isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro";
    }

    if (icon) {
      icon.classList.toggle("fa-moon", !isDark);
      icon.classList.toggle("fa-sun", isDark);
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute("content", isDark ? "#111111" : "#FFFFFF");
    }
  }

  applyTheme(root.dataset.theme);
  if (toggle) {
    toggle.addEventListener("click", function () {
      const nextTheme = root.dataset.theme === "dark"
        ? "light"
        : "dark";

      localStorage.setItem(storageKey, nextTheme);
      applyTheme(nextTheme);
    });
  }
})();
