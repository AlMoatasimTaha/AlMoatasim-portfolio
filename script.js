"use strict";
document.documentElement.classList.add("js");
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
let savedTheme;
try { savedTheme = localStorage.getItem("portfolio-theme"); } catch {}
const preference = window.matchMedia("(prefers-color-scheme: dark)");
function setTheme(theme, remember = false) {
  root.dataset.theme = theme;
  const isDark = theme === "dark";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.firstElementChild.textContent = isDark ? "☀" : "☾";
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#0f172a" : "#f8fafc";
  if (remember) { try { localStorage.setItem("portfolio-theme", theme); } catch {} }
}
setTheme(["light","dark"].includes(savedTheme) ? savedTheme : preference.matches ? "dark" : "light");
themeToggle.hidden = false;
themeToggle.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark", true));
const nav = document.getElementById("navigation");
const menu = document.getElementById("menu-toggle");
const mobile = window.matchMedia("(max-width: 680px)");
function closeMenu() { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); }
function updateMenu() { menu.hidden = !mobile.matches; closeMenu(); }
updateMenu();
mobile.addEventListener("change", updateMenu);
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => { if (event.key === "Escape" && nav.classList.contains("open")) { closeMenu(); menu.focus(); } });
const filterBar = document.querySelector(".filters");
const filters = [...filterBar.querySelectorAll("button")];
const projects = [...document.querySelectorAll(".project")];
filterBar.hidden = false;
function filter(category) {
  filters.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.filter === category)));
  projects.forEach(project => { project.hidden = category !== "all" && project.dataset.category !== category; });
  document.getElementById("filter-status").textContent = projects.filter(project => !project.hidden).length + " projects shown.";
}
filters.forEach(button => button.addEventListener("click", () => filter(button.dataset.filter)));
document.querySelector(".panel-link").addEventListener("click", () => {
  filter("all");
  document.querySelector("#rag details").open = true;
});
