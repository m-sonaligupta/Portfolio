(() => {
"use strict";
const root = document.documentElement;
const theme = document.querySelector(".theme");
const menu = document.querySelector(".menu");
const nav = document.querySelector("#nav");
const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
const write = (key, value) => { try { localStorage.setItem(key, value); } catch { /* browser storage unavailable */ } };
const applyTheme = (value) => {
  root.dataset.theme = value === "light" ? "light" : "dark";
  if (theme) {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    theme.textContent = next === "light" ? "Light mode" : "Dark mode";
    theme.setAttribute("aria-label", "Switch to " + next + " theme");
  }
};
applyTheme(read("sg-portfolio-theme") || "dark");
if (theme) { theme.hidden = false; theme.addEventListener("click", () => {
  applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
  write("sg-portfolio-theme", root.dataset.theme);
}); }
if (menu && nav) {
  const small = matchMedia("(max-width: 800px)");
  const setMenu = (open) => { nav.hidden = small.matches && !open; menu.setAttribute("aria-expanded", String(small.matches && open)); };
  menu.hidden = false;
  setMenu(false);
  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if(e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") { setMenu(false); menu.focus(); } });
  small.addEventListener("change", () => setMenu(false));
}
const milestones = Array.from(document.querySelectorAll("[data-milestone]"));
const progress = document.querySelector("#progress");
const count = document.querySelector("#progress-count");
if (milestones.length && progress && count) {
  const update = () => { const completed = milestones.filter(x => x.checked).length; progress.max = milestones.length; progress.value = completed; count.textContent = completed + " of " + milestones.length + " milestones completed"; };
  milestones.forEach(input => { const key = "sg-portfolio-milestone-" + input.dataset.milestone; input.checked = read(key) === "true"; input.addEventListener("change", () => { write(key, String(input.checked)); update(); }); });
  update();
}
})();