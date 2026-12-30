import { el, icon, hkToday } from "./ui.js?v=2";
import { loadState, getMistakeIds } from "./store.js?v=2";
import { PAPER_SETS } from "./data/papers.js?v=2";
import { QUESTIONS } from "./data/questions.js?v=3";
import { EXPLAIN_CARDS } from "./data/explain.js?v=2";
import { SYLLABUS } from "./syllabus.js?v=2";

function dailyCard(s) {
  const unread = EXPLAIN_CARDS.filter((c) => !s.explainRead.includes(c.id));
  const pool = unread.length ? unread : EXPLAIN_CARDS;
  const seed = hkToday().split("-").reduce((a, b) => a + Number(b), 0);
  return pool[seed % pool.length];
}

export function renderHome(root) {
  const s = loadState();
  const mistakes = getMistakeIds().length;
  const card = dailyCard(s);
  const totalQ = s.attempts.reduce((n, a) => n + a.total, 0);
  const totalRight = s.attempts.reduce((n, a) => n + a.score, 0);
  const acc = totalQ ? Math.round((totalRight / totalQ) * 100) : null;
  const paperYearsBuilt = PAPER_SETS.filter((p) => p.inPractice && p.id !== "sp").length;
  const mapCount = PAPER_SETS.filter((p) => p.hasMap).length;

  // Hero banner with compass ornament (echoing syssch.github.io hero ornament)
  const hero = el("section", { class: "hero" }, [
    (() => {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "hero-orn");
      svg.setAttribute("viewBox", "0 0 260 260");
      svg.setAttribute("fill", "none");
      svg.setAttribute("aria-hidden", "true");
      svg.innerHTML = `<circle cx="130" cy="130" r="108" stroke="#99e2d2" stroke-width="1.5"/>
        <ellipse cx="130" cy="130" rx="52" ry="108" stroke="#99e2d2" stroke-width="1.4"/>
        <path d="M26 98h208M26 162h208M130 16v228" stroke="#99e2d2" stroke-width="1.2"/>
        <circle cx="130" cy="130" r="8" fill="#ffd54a"/>`;
      return svg;
    })(),
    el("span", { class: "hero-eyebrow" }, [icon("compass"), "Sing Yin Secondary School · HKDSE Geography"]),
    el("h1", {}, "SYSS Geography Practice"),
    el("p", {}, `Modelled on Mr. Cheung Shi’s SYSS Physics platform — practise ${QUESTIONS.length} HKDSE Geography MC questions (MC sections from ${paperYearsBuilt} exams, 2012–2023, with ${mapCount} colour Map Extracts + 27 worked Sample Paper questions), check 2012–2025 answer keys, and review essay cards. The 2020 map extract is unavailable.`),
    el("div", { class: "hero-actions" }, [
      el("a", { href: "#/practise", class: "btn hero-pri" }, [icon("pencil"), `Start MC Practice (${QUESTIONS.length})`]),
      el("a", { href: "#/papers", class: "btn hero-sec" }, [icon("file-text"), "Past Paper Library"]),
      el("a", { href: "#/explain", class: "btn hero-sec" }, [icon("book"), "Explain Cards"]),
    ]),
  ]);

  // Card of the Day (from syssch/physics home!)
  const dailyDone = s.explainDailyDate === hkToday();
  const todayPanel = el("div", { class: "panel today" }, [
    icon("sparkles"),
    el("div", { style: "flex:1;min-width:220px;" }, [
      el("div", { class: "muted", style: "font-size:.82rem;font-weight:600;text-transform:uppercase;letter-spacing:.03em;" }, dailyDone ? "Card of the Day · Completed today" : "Card of the Day · +300 pts"),
      el("strong", {}, `${card.ref} — ${card.pattern}`),
    ]),
    el("a", { href: `#/explain/${card.id}`, class: dailyDone ? "btn small" : "btn primary small" }, dailyDone ? "Review card" : "Open card"),
  ]);

  // Quick Feature Cards (echoing syssch.github.io portal-grid)
  const portal = el("section", { class: "portal-grid" }, [
    el("a", { href: "#/papers", class: "site-card" }, [
      el("div", { class: "site-card-top" }, [
        el("span", { class: "site-emblem blue" }, icon("file-text")),
        el("span", { class: "tag comp" }, `${paperYearsBuilt} MC sections + keys`),
      ]),
      el("h3", {}, "Past Papers & Answer Keys (2012–2025)"),
      el("p", {}, "Direct launch into 2012–2023 HKDSE MC sections, HKEAA exemplars and frameworks, public PDF links, and interactive MC Answer Key Checkers."),
      el("span", { class: "site-cta" }, ["Open library", icon("arrow-right")]),
    ]),
    el("a", { href: "#/practise", class: "site-card" }, [
      el("div", { class: "site-card-top" }, [
        el("span", { class: "site-emblem" }, icon("pencil")),
        el("span", { class: mistakes ? "tag gold" : "tag" }, mistakes ? `${mistakes} mistakes to redo` : `${QUESTIONS.length} verified MC`),
      ]),
      el("h3", {}, "Past-Paper & Topic MC Practice"),
      el("p", {}, `Sit 2012–2023 HKDSE MC sections in order with scanned figures and ${mapCount} colour Map Extracts, filter by Issue, or drill 27 worked Sample Paper questions.`),
      el("span", { class: "site-cta" }, ["Practise now", icon("arrow-right")]),
    ]),
    el("a", { href: "#/explain", class: "site-card" }, [
      el("div", { class: "site-card-top" }, [
        el("span", { class: "site-emblem amber" }, icon("book")),
        el("span", { class: "tag" }, `${s.explainRead.length}/${EXPLAIN_CARDS.length} read`),
      ]),
      el("h3", {}, "Explain & Essay Cards"),
      el("p", {}, "Structured and short-essay answer frameworks covering all 7 Compulsory Issues and 4 Electives, with key marking points and examiner tips."),
      el("span", { class: "site-cta" }, ["Study cards", icon("arrow-right")]),
    ]),
    el("a", { href: "#/history", class: "site-card" }, [
      el("div", { class: "site-card-top" }, [
        el("span", { class: "site-emblem slate" }, icon("chart-bar")),
        el("span", { class: "tag" }, acc !== null ? `${acc}% accuracy` : "Browser-saved"),
      ]),
      el("h3", {}, "My Progress & Results"),
      el("p", {}, "Track your sets completed, accuracy by Issue (weakest first), saved bookmarks, and review any previous practice attempt — stored privately in your browser."),
      el("span", { class: "site-cta" }, ["View progress", icon("arrow-right")]),
    ]),
  ]);

  // Quick stats row
  const stats = el("div", { class: "statgrid" }, [
    el("div", { class: "statcard" }, [el("div", { class: "statval" }, String(QUESTIONS.length)), el("div", { class: "statlabel" }, "Verified MC questions")]),
    el("div", { class: "statcard" }, [el("div", { class: "statval" }, String(s.attempts.length)), el("div", { class: "statlabel" }, "Practice sets done")]),
    el("div", { class: "statcard" }, [el("div", { class: "statval" }, acc !== null ? `${acc}%` : "—"), el("div", { class: "statlabel" }, "Overall accuracy")]),
    el("div", { class: "statcard" }, [el("div", { class: "statval" }, `${s.explainRead.length}/${EXPLAIN_CARDS.length}`), el("div", { class: "statlabel" }, "Explain cards read")]),
  ]);

  // Curriculum Overview
  const syllabusPanel = el("section", { class: "panel" }, [
    el("div", { class: "panelhead" }, [
      el("h2", {}, [icon("map"), " HKDSE Geography Curriculum Map"]),
      el("span", { class: "muted", style: "font-size:.85rem;" }, "EDB / HKEAA 2022–2025 Framework"),
    ]),
    el("div", { class: "areas2" }, SYLLABUS.map((t) =>
      el("div", { style: "padding:.4rem 0;" }, [
        el("div", { style: "font-weight:700;margin-bottom:.35rem;" }, [
          el("span", { class: t.group === "Compulsory" ? "tag comp" : t.group === "Skills" ? "tag gold" : "tag elec", style: "margin-right:.45rem;" }, t.group),
          t.en,
        ]),
        el("ul", { style: "margin:0;padding-left:1.2rem;font-size:.9rem;color:var(--muted);" },
          t.issues.map((i) => el("li", { style: "margin:.22rem 0;" }, [
            el("a", { href: `#/practise?issue=${i.id}`, style: "text-decoration:none;color:var(--fg);font-weight:500;" }, `${i.id} · ${i.short}`),
            ` — ${i.zh}`,
          ]))
        ),
      ])
    )),
  ]);

  // How to earn points panel (mirroring syssch/physics home!)
  const pointsPanel = el("section", { class: "panel points-panel" }, [
    el("div", { class: "panelhead" }, [
      el("h2", {}, [icon("trophy"), " How to earn points"]),
      el("span", { class: "muted", style: "font-size:.84rem;" }, "Saved locally in this browser (no login needed)"),
    ]),
    el("div", { class: "pt-grid" }, [
      el("div", { class: "pt-item" }, [icon("check"), el("strong", {}, "+100 pts"), el("span", {}, "For every correct answer in Practice or Redo my mistakes.")]),
      el("div", { class: "pt-item" }, [icon("flame"), el("strong", {}, "+200 / +500 pts"), el("span", {}, "Bonus for scoring 75–89% (+200) or 90%+ (+500) in sets of 5+ questions.")]),
      el("div", { class: "pt-item" }, [icon("book"), el("strong", {}, "+300 pts"), el("span", {}, "Once a day when you read and mark the Card of the Day as read.")]),
    ]),
  ]);

  root.replaceChildren(hero, todayPanel, portal, stats, syllabusPanel, pointsPanel);
}
