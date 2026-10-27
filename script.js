const themeToggle = document.querySelector(".theme-toggle");

if (themeToggle) {
  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  const useLightTheme = savedTheme ? savedTheme === "light" : prefersLight;

  function setTheme(isLight) {
    document.body.classList.toggle("theme-light", isLight);
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.setAttribute(
      "aria-label",
      isLight ? "Switch to dark mode" : "Switch to light mode"
    );
    themeToggle.innerHTML = isLight
      ? '<i class="fa-solid fa-moon" aria-hidden="true"></i><span>Dark</span>'
      : '<i class="fa-solid fa-sun" aria-hidden="true"></i><span>Light</span>';
  }

  setTheme(useLightTheme);

  themeToggle.addEventListener("click", () => {
    const isLight = !document.body.classList.contains("theme-light");
    setTheme(isLight);
    localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
  });
}
