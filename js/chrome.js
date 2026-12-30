import { getTheme, setTheme } from "./theme.js?v=2";
import { el, icon } from "./ui.js?v=2";
import { loadState, getMistakeIds } from "./store.js?v=2";

const NAV = [
  { href: "#/", icon: "home", label: "Home", match: /^#?\/?$/ },
  { href: "#/papers", icon: "file-text", label: "Past Papers", short: "Papers", match: /^#\/papers/ },
  { href: "#/practise", icon: "pencil", label: "Practise", match: /^#\/practise/, badge: "mistakes" },
  { href: "#/explain", icon: "book", label: "Explain", match: /^#\/explain/ },
  { href: "#/history", icon: "chart-bar", label: "My Results", short: "Results", match: /^#\/(history|review)/ },
];

function themeButton() {
  const btn = el("button", { type: "button", class: "theme-btn", "aria-label": "Toggle dark theme", title: "Toggle light / dark theme" });
  const sync = () => {
    const dark = document.documentElement.dataset.theme === "dark";
    btn.replaceChildren(icon(dark ? "sun" : "moon"));
    btn.title = dark ? "Switch to light theme" : "Switch to dark theme";
  };
  btn.addEventListener("click", () => {
    const cur = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    setTheme(cur === "dark" ? "light" : "dark");
    sync();
  });
  sync();
  return btn;
}

export function renderChrome() {
  const navEl = document.getElementById("nav");
  const tabEl = document.getElementById("tabbar");
  const userEl = document.getElementById("user");
  const menuBtn = document.getElementById("menuBtn");

  navEl.replaceChildren(...NAV.map((n) => {
    const a = el("a", { href: n.href, class: "navlink", dataset: { match: n.match.source } }, [icon(n.icon), n.label]);
    if (n.badge) a.append(el("span", { class: "navbadge", dataset: { key: n.badge }, hidden: true }));
    return a;
  }));

  tabEl.replaceChildren(...NAV.map((n) => {
    const a = el("a", { href: n.href, dataset: { match: n.match.source } }, [icon(n.icon), el("span", {}, n.short || n.label)]);
    if (n.badge) a.append(el("span", { class: "navbadge", dataset: { key: n.badge }, hidden: true }));
    return a;
  }));

  const chip = el("span", { class: "chip-pts", id: "ptsChip", title: "Points saved in this browser" }, "0 pts");
  const badge = el("a", { href: "#/history", class: "avatar", title: "My Geography progress", "aria-label": "My progress" }, "SG");
  userEl.replaceChildren(chip, themeButton(), badge);

  if (menuBtn && !menuBtn.dataset.bound) {
    menuBtn.dataset.bound = "1";
    menuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      document.body.classList.toggle("menu-open");
    });
    document.addEventListener("click", (e) => {
      if (e.target.closest("#nav a, #tabbar a") || (!e.target.closest("#nav") && !e.target.closest("#menuBtn"))) {
        document.body.classList.remove("menu-open");
      }
    });
  }
  updateChrome();
}

export function updateChrome() {
  const s = loadState();
  const chip = document.getElementById("ptsChip");
  if (chip) chip.textContent = `HKDSE · ${s.points.toLocaleString()} pts`;
  const mistakes = getMistakeIds().length;
  document.querySelectorAll('.navbadge[data-key="mistakes"]').forEach((b) => {
    b.hidden = !mistakes;
    b.textContent = mistakes ? `${mistakes} fix` : "";
  });
  const h = location.hash || "#/";
  document.querySelectorAll("#nav [data-match], #tabbar [data-match]").forEach((n) => {
    const on = new RegExp(n.dataset.match).test(h);
    n.classList.toggle("on", on);
    if (on) n.setAttribute("aria-current", "page");
    else n.removeAttribute("aria-current");
  });
  void getTheme;
}
