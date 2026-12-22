// Paste your GitHub profile link between the quotes to activate it.
const GITHUB_URL = "";
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

if (GITHUB_URL) {
  Object.assign($("#github"), { href: GITHUB_URL, target: "_blank", rel: "noopener", title: "GitHub" });
  $("#github").removeAttribute("aria-disabled");
}

function setTheme(t) {
  document.documentElement.dataset.theme = t;
  $("#theme").textContent = t === "dark" ? "🌙" : "☀️";
  $("#theme").setAttribute("aria-label", `Switch to ${t === "dark" ? "light" : "dark"} mode`);
  try { localStorage.setItem("theme", t); } catch {}
}
let saved;
try { saved = localStorage.getItem("theme"); } catch {}
setTheme(saved || "dark");
$("#theme").onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");

function menu(open) {
  $("#nav").classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", open);
}
$("#menu").onclick = () => menu(!$("#nav").classList.contains("open"));
$$("#nav a").forEach(a => a.addEventListener("click", () => menu(false)));

function onScroll() {
  $("#top").classList.toggle("show", scrollY > 500);
  let current = "home";
  $$("main section").forEach(s => { if (s.getBoundingClientRect().top < innerHeight / 3) current = s.id; });
  if (innerHeight + scrollY >= document.body.scrollHeight - 5) current = "contact";
  $$("#nav a").forEach(a => a.classList.toggle("active", a.hash === "#" + current));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove("hide"); io.unobserve(e.target); }
  }), { threshold: 0.1 });
  $$(".card").forEach(c => { c.classList.add("hide"); io.observe(c); });
}
