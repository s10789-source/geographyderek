import { el, icon, fmtSize, toast } from "./ui.js?v=2";
import { PAPER_SETS, LEVEL5_EXEMPLARS, OFFICIAL_REFS } from "./data/papers.js?v=3";

let state = {
  lang: "eng",      // "eng" | "chi" | "both"
  year: "all",      // "all" | yearId
  q: "",
  activeKeyYear: null,
  userAnswers: {},  // { [year]: { [qNum]: "A"|"B"|"C"|"D"|"" } }
  revealed: {},     // { [year]: bool }
};

function fileBtn(f, langBadge) {
  const cls = ["pp-btn", f.kind === "map" ? "map" : f.kind === "ans" ? "ans" : f.kind === "per" ? "per" : ""].join(" ").trim();
  const ic = f.kind === "map" ? "map-2" : f.kind === "ans" ? "checklist" : f.kind === "per" ? "report-analytics" : "file-type-pdf";
  const sz = f.size ? ` · ${fmtSize(f.size)}` : "";
  return el("a", {
    href: f.url,
    target: "_blank",
    rel: "noopener",
    class: cls,
    title: `Open ${f.label}${sz} in new tab`,
  }, [icon(ic), langBadge ? `${langBadge}: ${f.label}` : f.label]);
}

function renderKeyChecker(yearSet, onClose) {
  const yr = yearSet.id;
  if (!state.userAnswers[yr]) state.userAnswers[yr] = {};
  const ans = state.userAnswers[yr];
  const rev = !!state.revealed[yr];
  const key = yearSet.mcKey;

  let rightCount = 0;
  let answeredCount = 0;
  for (let i = 0; i < key.length; i++) {
    const pick = ans[i + 1] || "";
    if (pick) answeredCount++;
    if (pick && pick === key[i]) rightCount++;
  }

  const grid = el("div", { class: "key-grid" }, key.map((correct, idx) => {
    const num = idx + 1;
    const pick = ans[num] || "";
    const ok = rev && pick === correct;
    const no = rev && pick && pick !== correct;
    const sel = el("select", { "aria-label": `Question ${num} answer` }, [
      el("option", { value: "", selected: !pick }, "–"),
      ...["A", "B", "C", "D"].map((l) => el("option", { value: l, selected: pick === l }, l)),
    ]);
    sel.addEventListener("change", () => {
      ans[num] = sel.value;
      const box = document.getElementById("keyCheckerBox");
      if (box) box.replaceWith(renderKeyChecker(yearSet, onClose));
    });
    return el("div", { class: `key-cell${ok ? " ok" : no ? " no" : ""}` }, [
      el("strong", {}, `${num}.`),
      sel,
      el("span", { class: "kbadge", style: rev ? "" : "opacity:.35;" }, rev ? (ok ? "✓" : correct) : "·"),
    ]);
  }));

  const panel = el("section", { class: "panel key-panel", id: "keyCheckerBox" }, [
    el("div", { class: "panelhead" }, [
      el("h2", {}, [icon("checklist"), ` ${yearSet.title} MC Answer Key Checker (${key.length} Qs)`]),
      el("button", { type: "button", class: "btn small", onclick: onClose }, [icon("x"), "Close"]),
    ]),
    el("p", { class: "muted", style: "margin:0 0 .6rem;font-size:.9rem;" },
      rev
        ? `Score: ${rightCount} / ${key.length} (${Math.round((rightCount / key.length) * 100)}%) · ${answeredCount} answered. Verified from HOKSI Education's public MC answer table.`
        : `Enter your answers below to self-mark, or reveal the full ${yearSet.title} answer key immediately.`
    ),
    el("div", { class: "row", style: "margin-top:0;" }, [
      el("button", {
        type: "button", class: "btn primary small",
        onclick: () => {
          state.revealed[yr] = !state.revealed[yr];
          const box = document.getElementById("keyCheckerBox");
          if (box) box.replaceWith(renderKeyChecker(yearSet, onClose));
          if (state.revealed[yr]) toast(`Revealed ${yr} MC key (${rightCount}/${key.length})`);
        },
      }, [icon(rev ? "eye-off" : "eye"), rev ? "Hide answers" : "Check / Reveal answers"]),
      el("button", {
        type: "button", class: "btn small",
        onclick: () => {
          state.userAnswers[yr] = {};
          state.revealed[yr] = false;
          const box = document.getElementById("keyCheckerBox");
          if (box) box.replaceWith(renderKeyChecker(yearSet, onClose));
        },
      }, [icon("refresh"), "Clear"]),
      el("a", {
        href: "https://hoksiresources.com/en/articles/hkdse-geo-suggested-solutions-to-past-papers-all-year-mc",
        target: "_blank", rel: "noopener", class: "btn small",
      }, [icon("external-link"), "Source: HOKSI"]),
    ]),
    grid,
  ]);
  return panel;
}

export function renderPapers(root) {
  const redraw = () => renderPapers(root);

  const head = el("div", {}, [
    el("h1", {}, [icon("file-text"), " HKDSE Geography Past Papers"]),
    el("p", { class: "muted", style: "margin:-.3rem 0 1rem;" },
      "Practise 380 MC questions from the 2012–2023 HKDSE exams and 27 worked Sample Paper questions, with 11 colour Map Extracts. The 2020 map extract is unavailable. The library also links HKEAA / EDB resources and has MC Answer Key Checkers for 2012–2025."
    ),
  ]);

  // Language Tabs
  const langTabs = el("div", { class: "tabs", role: "tablist", "aria-label": "Language" }, [
    ["eng", "English"], ["chi", "中文"], ["both", "Both"],
  ].map(([val, lbl]) => el("button", {
    type: "button",
    class: `tab${state.lang === val ? " on" : ""}`,
    onclick: () => { state.lang = val; redraw(); },
  }, lbl)));

  // Filters
  const yearSel = el("select", { "aria-label": "Filter by year" }, [
    el("option", { value: "all", selected: state.year === "all" }, "All years (2012–2025, PP, SP)"),
    ...PAPER_SETS.map((p) => el("option", { value: p.id, selected: state.year === p.id }, `${p.title} (${p.format})`)),
  ]);
  yearSel.addEventListener("change", () => { state.year = yearSel.value; redraw(); });

  const searchIn = el("input", {
    type: "search",
    placeholder: "Search year, map, exemplar, 2023…",
    value: state.q,
    "aria-label": "Search past papers",
  });
  let tmr = null;
  searchIn.addEventListener("input", () => {
    state.q = searchIn.value;
    clearTimeout(tmr);
    tmr = setTimeout(() => {
      const pos = searchIn.selectionStart;
      redraw();
      const next = root.querySelector('input[type="search"]');
      if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (e) {} }
    }, 150);
  });

  const controls = el("section", { class: "panel" }, [
    el("div", { class: "row", style: "margin:0;" }, [langTabs, yearSel, searchIn]),
  ]);

  // Active MC Key Checker panel if selected
  const activeSet = state.activeKeyYear ? PAPER_SETS.find((p) => p.id === state.activeKeyYear && p.mcKey) : null;
  const checkerNode = activeSet ? renderKeyChecker(activeSet, () => { state.activeKeyYear = null; redraw(); }) : null;

  // Filter rows
  const kw = state.q.trim().toLowerCase();
  const rows = PAPER_SETS.filter((p) => {
    if (state.year !== "all" && p.id !== state.year) return false;
    if (!kw) return true;
    const hay = [p.id, p.title, p.zhTitle, p.note, p.format, ...p.eng.map((x) => x.label), ...p.chi.map((x) => x.label)].join(" ").toLowerCase();
    return hay.includes(kw);
  });

  const table = el("table", { class: "grid" }, [
    el("thead", {}, el("tr", {}, [
      el("th", { style: "width:140px;" }, "Year / Set"),
      el("th", { style: "width:88px;" }, "Format"),
      el("th", {}, "Available PDFs & Official Links"),
      el("th", { style: "width:145px;" }, "MC Answer Key"),
    ])),
    el("tbody", {}, rows.length ? rows.map((p) => {
      const links = [];
      if (state.lang === "eng" || state.lang === "both") {
        p.eng.forEach((f) => links.push(fileBtn(f, state.lang === "both" ? "EN" : "")));
      }
      if (state.lang === "chi" || state.lang === "both") {
        p.chi.forEach((f) => links.push(fileBtn(f, state.lang === "both" ? "中" : "")));
      }
      return el("tr", {}, [
        el("td", {}, [
          el("div", { style: "font-weight:700;" }, state.lang === "chi" ? p.zhTitle : p.title),
          el("div", { class: "muted", style: "font-size:.78rem;" }, state.lang === "chi" ? p.title : p.zhTitle),
        ]),
        el("td", {}, el("span", { class: p.format === "20 MC" ? "tag comp" : "tag" }, p.format)),
        el("td", {}, [
          el("div", { class: "pp-links" }, [
            p.inPractice
              ? el("a", { href: `#/practise?paper=${p.id}`, class: "pp-btn ans" }, [icon("player-play"), p.id === "sp" ? "Practise (27 Qs)" : `Practise (${p.mcKey ? p.mcKey.length : ""} Qs)`])
              : null,
            p.hasMap
              ? el("a", { href: `img/papers/${p.id}/map.webp`, target: "_blank", rel: "noopener", class: "pp-btn map" }, [icon("map-2"), "Map Extract"])
              : null,
            ...links,
          ].filter(Boolean)),
          p.note ? el("div", { class: "muted", style: "font-size:.78rem;margin-top:.3rem;" }, p.note) : null,
        ]),
        el("td", {}, p.mcKey
          ? el("button", {
              type: "button",
              class: "pp-btn key",
              onclick: () => {
                state.activeKeyYear = p.id;
                redraw();
                window.scrollTo({ top: 0, behavior: "smooth" });
              },
            }, [icon("checklist"), `Check (${p.mcKey.length})`])
          : el("span", { class: "muted", style: "font-size:.82rem;" }, p.id === "sp" ? "In Practise tab" : "See PDF")),
      ]);
    }) : el("tr", {}, el("td", { colspan: 4, class: "muted" }, "No matching past paper sets found."))),
  ]);

  // HKEAA Level 5 candidate-response exemplars, grouped by exam year.
  const level5Section = el("section", { class: "panel" }, [
    el("div", { class: "panelhead" }, [
      el("h2", {}, [icon("checklist"), " Level 5 Exemplars by Year (2012–2025)"]),
    ]),
    el("p", { class: "muted", style: "margin:0 0 .7rem;font-size:.9rem;" },
      "Direct HKEAA Level 5 candidate-response PDFs are verified for 2021–2025. No official public exemplar link could be verified for 2012–2020, so those years are clearly marked instead of linking unofficial copies."
    ),
    el("div", { class: "scroll", style: "margin-bottom:0;" }, el("table", { class: "grid" }, [
      el("thead", {}, el("tr", {}, [el("th", {}, "Exam Year"), el("th", {}, "Official HKEAA Resource")])),
      el("tbody", {}, LEVEL5_EXEMPLARS.map((item) => el("tr", {}, [
        el("td", { style: "font-weight:600;" }, `${item.year} HKDSE Geography`),
        el("td", {}, item.url
          ? el("div", { class: "pp-links" }, [
              el("a", { href: item.url, target: "_blank", rel: "noopener", class: "pp-btn ans", title: item.title }, [icon("external-link"), "Level 5 Exemplar (PDF)"]),
              el("a", { href: item.archiveUrl, target: "_blank", rel: "noopener", class: "pp-btn", title: `HKEAA ${item.year} Geography sample-performance archive entry` }, [icon("external-link"), "HKEAA archive entry"]),
            ])
          : el("span", { class: "muted", style: "font-size:.85rem;" }, "No official public link verified")),
      ]))),
    ])),
  ]);

  // Official Syllabus & External Index section
  const refSection = el("section", { class: "panel" }, [
    el("div", { class: "panelhead" }, [
      el("h2", {}, [icon("world"), " Official Syllabus, Reports & Online Indexes"]),
    ]),
    el("div", { class: "scroll", style: "margin-bottom:0;" }, el("table", { class: "grid" }, [
      el("thead", {}, el("tr", {}, [el("th", {}, "Resource"), el("th", {}, "Source"), el("th", {}, "Type"), el("th", {}, "Link")])),
      el("tbody", {}, OFFICIAL_REFS.map((r) => el("tr", {}, [
        el("td", { style: "font-weight:500;" }, r.title),
        el("td", { class: "muted" }, r.org),
        el("td", {}, el("span", { class: "tag" }, r.kind)),
        el("td", {}, el("a", { href: r.url, target: "_blank", rel: "noopener", class: "pp-btn" }, [icon("external-link"), "Open"])),
      ]))),
    ])),
  ]);

  const nodes = [head, controls];
  if (checkerNode) nodes.push(checkerNode);
  nodes.push(el("div", { class: "scroll" }, table));
  nodes.push(level5Section);
  nodes.push(refSection);
  root.replaceChildren(...nodes);
}
