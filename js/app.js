import "./theme.js?v=2";
import { renderChrome, updateChrome } from "./chrome.js?v=2";
import { setRefSheetVisible } from "./reference.js?v=2";
import { renderHome } from "./home.js?v=4";
import { renderPapers } from "./papers.js?v=4";
import { renderPractise } from "./quiz.js?v=4";
import { renderExplain } from "./explain.js?v=2";
import { renderHistory } from "./history.js?v=4";
import { el } from "./ui.js?v=2";

const app = document.getElementById("app");

function ensureFooter() {
  if (document.querySelector("footer.site-foot")) return;
  document.body.append(el("footer", { class: "site-foot" }, [
    el("span", {}, "SYSS Geography Practice · Design adapted from SYSS Physics (syssch/physics & syssch.github.io)"),
    el("span", {}, [
      "Sources: ",
      el("a", { href: "https://www.hkeaa.edu.hk/en/hkdse/hkdse_subj.html?A2&2&13", target: "_blank", rel: "noopener" }, "HKEAA"),
      " · ",
      el("a", { href: "https://dsepp.com/", target: "_blank", rel: "noopener" }, "dsepp.com"),
      " · ",
      el("a", { href: "https://dse247.com/subject/geography/", target: "_blank", rel: "noopener" }, "dse247.com"),
      " · ",
      el("a", { href: "https://hoksiresources.com/en/articles/hkdse-geo-suggested-solutions-to-past-papers-all-year-mc", target: "_blank", rel: "noopener" }, "HOKSI MC Keys"),
    ]),
  ]));
}

function route() {
  const raw = location.hash || "#/";
  const [pathPart, queryPart] = raw.replace(/^#/, "").split("?");
  const parts = pathPart.split("/").filter(Boolean);
  const params = new URLSearchParams(queryPart || "");

  updateChrome();
  const showRef = parts[0] === "practise" || parts[0] === "review";
  setRefSheetVisible(showRef);

  if (parts.length === 0) renderHome(app);
  else if (parts[0] === "papers") renderPapers(app);
  else if (parts[0] === "practise") renderPractise(app, params);
  else if (parts[0] === "explain") renderExplain(app, parts[1] || null);
  else if (parts[0] === "history") renderHistory(app, null);
  else if (parts[0] === "review" && parts[1]) renderHistory(app, parts[1]);
  else renderHome(app);

  window.scrollTo(0, 0);
}

renderChrome();
ensureFooter();
window.addEventListener("hashchange", route);
route();
