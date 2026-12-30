import { el, icon, toast } from "./ui.js?v=2";
import { QUESTIONS } from "./data/questions.js?v=3";
import { PAPER_SETS } from "./data/papers.js?v=2";
import { ALL_ISSUES, ISSUE_MAP } from "./syllabus.js?v=2";
import { loadState, addAttempt, getMistakeIds, toggleLike } from "./store.js?v=2";
import { updateChrome } from "./chrome.js?v=2";

let activeQuiz = null; // { title, mode, questions, answers, submittedAttempt }
let filters = { paper: "all", issue: "all", skill: "all", count: "10", order: "shuffle" };

const PAPER_ORDER = ["2023", "2022", "2021", "2020", "2019", "2018", "2017", "2016", "2015", "2014", "2013", "2012", "sp"];
function paperLabel(id) {
  if (id === "sp") return "Sample Paper";
  return `${id} HKDSE`;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function issueName(issue) {
  const known = ISSUE_MAP[issue];
  return known ? `${known.id} · ${known.short}` : issue || "Issue not tagged";
}

export function renderQuestionCard(q, idx, { selected, locked, onSelect, liked }) {
  const iss = ISSUE_MAP[q.issue];
  const isRight = locked && selected === q.answer;
  const isWrong = locked && selected && selected !== q.answer;

  const head = el("div", { class: "qhead" }, [
    el("span", {}, [
      el("span", { class: "qnum" }, `${idx + 1}. `),
      el("span", { class: `tag${q.issue === "MAP" ? " gold" : iss ? " comp" : ""}`, style: "margin-left:.3rem;" }, issueName(q.issue)),
      q.skill ? el("span", { class: "tag", style: "margin-left:.3rem;" }, q.skill) : null,
    ]),
    el("span", { class: "qsource" }, q.source || ""),
  ]);

  const stemBox = el("div", { class: "qtext" }, q.stem ? [el("p", { style: "font-weight:500;" }, q.stem)] : []);

  if (Array.isArray(q.images) && q.images.length) {
    stemBox.append(el("div", { class: "q-images", "aria-label": "Source paper images" }, q.images.map((src, imageIdx) => {
      const isMap = /\/map\.webp(\?|$)/.test(src);
      const label = isMap
        ? "Colour Map Extract — open full size"
        : q.images.length > 1
        ? `Question ${q.qNum || imageIdx + 1} — open full size`
        : "Question image — open full size";
      return el("figure", { class: "q-image" }, [
        el("a", { href: src, target: "_blank", rel: "noopener noreferrer", "aria-label": label }, [
          el("img", { src, alt: isMap ? `${q.year} HKDSE colour Map Extract` : `${q.source || "HKDSE Geography"} cropped question`, loading: "lazy", decoding: "async" }),
        ]),
        el("figcaption", {}, el("a", { href: src, target: "_blank", rel: "noopener noreferrer" }, label)),
      ]);
    })));
  }

  if (q.table) {
    const tbl = el("table", { class: "pq-table" }, [
      el("thead", {}, el("tr", {}, q.table.headers.map((h) => el("th", {}, h)))),
      el("tbody", {}, q.table.rows.map((r) => el("tr", {}, r.map((c) => el("td", {}, c))))),
    ]);
    stemBox.append(tbl);
  }

  if (q.statements && q.statements.length) {
    stemBox.append(el("ul", { class: "statement-list" }, q.statements.map((st) => {
      const m = st.match(/^(\(\d+\))\s*(.*)$/);
      return m
        ? el("li", {}, [el("span", { class: "stmt-label" }, m[1]), el("span", {}, m[2])])
        : el("li", {}, st);
    })));
  }

  const isCompact = ["A", "B", "C", "D"].every((k) => q.options[k] === k);
  const opts = el("div", { class: isCompact ? "optlist compact" : "optlist" }, ["A", "B", "C", "D"].map((k) => {
    const cls = ["opt"];
    if (!locked && selected === k) cls.push("selected");
    if (locked && k === q.answer) cls.push("right");
    else if (locked && selected === k && selected !== q.answer) cls.push("wrong");
    const btn = el("button", {
      type: "button",
      class: cls.join(" "),
      disabled: locked,
      onclick: () => onSelect && onSelect(k),
    }, [
      el("span", { class: "optkey" }, isCompact ? k : `${k}.`),
      el("span", { class: "opttext" }, el("p", {}, q.options[k])),
    ]);
    return btn;
  }));

  const card = el("article", { class: "qcard", id: `q-${q.id}` }, [head, stemBox, opts]);

  if (locked) {
    const fbMsg = !selected
      ? `Blank — Correct answer: ${q.answer}`
      : isRight
      ? `Correct (+100 pts)`
      : `Incorrect — You chose ${selected}, answer is ${q.answer}`;
    card.append(el("p", { class: `fb ${isRight ? "good" : "bad"}` }, [
      fbMsg,
      typeof q.pctCorrect === "number" ? el("span", { class: "pct-badge" }, `HKEAA: ${q.pctCorrect}% correct`) : null,
    ]));

    card.append(el("details", { class: "solution", open: !isRight }, [
      el("summary", {}, q.explanationGeneric ? "Answer note & source" : "Worked explanation & why not"),
      el("div", { class: "soltext" }, [
        el("p", {}, [el("strong", {}, q.explanationGeneric ? "Answer note: " : "Explanation: "), q.explanation || "No explanation is available for this question."]),
        q.whyNot ? el("p", { class: "why-not" }, [el("strong", {}, "Why not the others: "), q.whyNot]) : null,
        q.schemeUrl ? el("p", {}, el("a", { href: q.schemeUrl, target: "_blank", rel: "noopener noreferrer" }, "View source answer key")) : null,
      ]),
    ]));

    const likeBtn = el("button", {
      type: "button",
      class: `btn small fbk-like${liked ? " on" : ""}`,
      onclick: () => {
        const now = toggleLike(q.id);
        likeBtn.classList.toggle("on", now);
        likeBtn.replaceChildren(icon(now ? "bookmark-filled" : "bookmark"), now ? "Saved" : "Save question");
        toast(now ? "Question saved to bookmarks" : "Removed from bookmarks");
      },
    }, [icon(liked ? "bookmark-filled" : "bookmark"), liked ? "Saved" : "Save question"]);

    card.append(el("div", { class: "fbk" }, [likeBtn, q.schemeUrl ? el("span", { class: "muted" }, "Source answer key linked above.") : null]));
  }
  return card;
}

function renderActiveQuiz(root, redraw) {
  const qz = activeQuiz;
  const s = loadState();
  const locked = !!qz.submittedAttempt;

  const top = el("div", { class: "row", style: "justify-content:space-between;margin-top:0;" }, [
    el("div", {}, [
      el("h1", { style: "margin:.2rem 0;" }, qz.title),
      el("p", { class: "muted", style: "margin:0;font-size:.9rem;" },
        locked ? "Marked & saved to My Results. Open the Skills & Data tab on the right while revising." : "Select one answer per question. Use the Skills & Data tab on the right edge for map formulas & exam tips."
      ),
    ]),
    el("button", { type: "button", class: "btn small", onclick: () => { activeQuiz = null; redraw(); } }, [icon("arrow-left"), "Back to Practice setup"]),
  ]);

  const nodes = [top];

  if (locked) {
    const a = qz.submittedAttempt;
    const pct = a.total ? Math.round((a.score / a.total) * 100) : 0;
    nodes.push(el("div", { class: "scorebox" }, [
      el("span", { class: "score" }, `${a.score} / ${a.total}`),
      el("div", { style: "flex:1;min-width:180px;" }, [
        el("div", { style: "font-weight:700;font-size:1.05rem;" }, `${pct}% · Earned +${a.pts.toLocaleString()} pts${a.bonus ? ` (includes +${a.bonus} bonus!)` : ""}`),
        el("div", { class: "muted", style: "font-size:.88rem;" }, "Wrong or blank questions are added to Redo my mistakes."),
      ]),
      el("button", {
        type: "button", class: "btn primary small",
        onclick: () => {
          activeQuiz = { title: qz.title, mode: qz.mode, questions: qz.mode === "paper" ? [...qz.questions] : shuffle(qz.questions), answers: {}, submittedAttempt: null };
          redraw();
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      }, [icon("refresh"), "Try again"]),
    ]));
  }

  qz.questions.forEach((q, idx) => {
    nodes.push(renderQuestionCard(q, idx, {
      selected: qz.answers[q.id] || "",
      locked,
      liked: s.likes.includes(q.id),
      onSelect: (k) => {
        qz.answers[q.id] = k;
        redraw();
      },
    }));
  });

  if (!locked) {
    const answered = qz.questions.filter((q) => qz.answers[q.id]).length;
    nodes.push(el("div", { class: "submitbar" }, [
      el("span", { class: "answered" }, `${answered} / ${qz.questions.length} answered`),
      el("button", {
        type: "button",
        class: "btn primary",
        onclick: () => {
          const att = addAttempt({ title: qz.title, mode: qz.mode, questions: qz.questions, answers: qz.answers });
          qz.submittedAttempt = att;
          updateChrome();
          toast(`Submitted! Scored ${att.score}/${att.total} (+${att.pts} pts)`);
          redraw();
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      }, [icon("check"), "Submit & mark"]),
    ]));
  }

  root.replaceChildren(...nodes);
}

export function renderPractise(root, params) {
  if (params && (params.get("issue") || params.get("paper"))) {
    if (params.get("issue")) {
      filters.issue = params.get("issue");
      filters.paper = "all";
    }
    if (params.get("paper")) {
      const p = params.get("paper");
      const qs = QUESTIONS.filter((q) => q.year === p).sort((a, b) => (a.qNum || 0) - (b.qNum || 0));
      if (qs.length) {
        activeQuiz = { title: `${paperLabel(p)} · MC Questions (${qs.length} Qs)`, mode: "paper", questions: qs, answers: {}, submittedAttempt: null };
      } else {
        filters.paper = p;
        activeQuiz = null;
      }
    } else {
      activeQuiz = null;
    }
  }
  const redraw = () => renderPractise(root);
  if (activeQuiz) {
    renderActiveQuiz(root, redraw);
    return;
  }

  const s = loadState();
  const mistakes = getMistakeIds();
  const skills = [...new Set(QUESTIONS.map((q) => q.skill))];
  const compIssues = ALL_ISSUES.filter((i) => i.group === "Skills" || i.group === "Compulsory");
  const listedIssues = new Set(compIssues.map((i) => i.id));
  const otherIssues = [...new Set(QUESTIONS.map((q) => q.issue).filter((issue) => issue && !listedIssues.has(issue)))];
  if (filters.issue !== "all" && filters.issue !== "saved" && !listedIssues.has(filters.issue) && !otherIssues.includes(filters.issue)) {
    otherIssues.push(filters.issue);
  }

  const filtered = QUESTIONS.filter((q) =>
    (filters.paper === "all" || q.year === filters.paper) &&
    (filters.issue === "all" || (filters.issue === "saved" ? s.likes.includes(q.id) : q.issue === filters.issue)) &&
    (filters.skill === "all" || q.skill === filters.skill)
  );

  const paperSel = el("select", { "aria-label": "Filter by exam paper" }, [
    el("option", { value: "all", selected: filters.paper === "all" }, `All papers (${QUESTIONS.length} Qs)`),
    ...PAPER_ORDER.map((pid) => {
      const cnt = QUESTIONS.filter((q) => q.year === pid).length;
      return el("option", { value: pid, selected: filters.paper === pid }, `${paperLabel(pid)} (${cnt} Qs)`);
    }),
  ]);
  paperSel.addEventListener("change", () => { filters.paper = paperSel.value; redraw(); });

  const issueSel = el("select", { "aria-label": "Filter by issue" }, [
    el("option", { value: "all", selected: filters.issue === "all" }, `All issues (${QUESTIONS.length} questions)`),
    ...compIssues.map((i) => {
      const cnt = QUESTIONS.filter((q) => q.issue === i.id).length;
      return el("option", { value: i.id, selected: filters.issue === i.id }, `${i.id} · ${i.short} (${cnt})`);
    }),
    ...otherIssues.map((issue) => {
      const cnt = QUESTIONS.filter((q) => q.issue === issue).length;
      return el("option", { value: issue, selected: filters.issue === issue }, `${issueName(issue)} (${cnt})`);
    }),
    el("option", { value: "saved", selected: filters.issue === "saved" }, `Bookmarked questions (${s.likes.length})`),
  ]);
  issueSel.addEventListener("change", () => { filters.issue = issueSel.value; redraw(); });

  const skillSel = el("select", { "aria-label": "Filter by skill" }, [
    el("option", { value: "all", selected: filters.skill === "all" }, "All skills tested"),
    ...skills.map((sk) => el("option", { value: sk, selected: filters.skill === sk }, sk)),
  ]);
  skillSel.addEventListener("change", () => { filters.skill = skillSel.value; redraw(); });

  const countSel = el("select", { "aria-label": "Number of questions" }, [
    ["5", "5 questions"], ["10", "10 questions"], ["20", "20 questions"], ["40", "40 questions"], ["all", "All matching"],
  ].map(([v, l]) => el("option", { value: v, selected: filters.count === v }, l)));
  countSel.addEventListener("change", () => { filters.count = countSel.value; });

  const startSet = () => {
    if (!filtered.length) { toast("No questions match that filter.", "error"); return; }
    const limit = filters.count === "all" ? filtered.length : Math.min(Number(filters.count), filtered.length);
    const ordered = filters.paper !== "all" ? [...filtered].sort((a, b) => (a.qNum || 0) - (b.qNum || 0)) : shuffle(filtered);
    const picked = ordered.slice(0, limit);
    const pLbl = filters.paper === "all" ? "" : `${paperLabel(filters.paper)} · `;
    const iLbl = filters.issue === "all" ? "Mixed HKDSE Practice" : filters.issue === "saved" ? "Bookmarked Questions" : `${filters.issue} · ${ISSUE_MAP[filters.issue]?.short || ""}`;
    const label = `${pLbl}${iLbl}`;
    activeQuiz = { title: label, mode: "practice", questions: picked, answers: {}, submittedAttempt: null };
    redraw();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startMistakes = () => {
    const qs = QUESTIONS.filter((q) => mistakes.includes(q.id));
    if (!qs.length) { toast("No mistakes waiting — nice work!"); return; }
    activeQuiz = { title: "Redo my mistakes", mode: "redo", questions: shuffle(qs), answers: {}, submittedAttempt: null };
    redraw();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const setup = el("section", { class: "panel" }, [
    el("h2", {}, [icon("adjustments"), " Build a Practice Set"]),
    el("p", { class: "muted", style: "margin:0 0 .8rem;font-size:.92rem;" },
      `Choose an exam year, syllabus issue, or set size from the ${QUESTIONS.length}-question bank (MC sections from 12 exams, 2012–2023, with 11 colour Map Extracts + 27 worked Sample Paper questions). The 2020 map extract is unavailable.`
    ),
    el("div", { class: "row" }, [paperSel, issueSel, skillSel, countSel]),
    el("div", { class: "row", style: "margin-bottom:0;" }, [
      el("button", { type: "button", class: "btn primary big", disabled: !filtered.length, onclick: startSet }, [icon("player-play"), `Start practice (${filtered.length} available)`]),
      el("button", { type: "button", class: "btn big", disabled: !mistakes.length, onclick: startMistakes }, [icon("repeat"), `Redo my mistakes (${mistakes.length})`]),
    ]),
  ]);

  const byPaper = el("section", { class: "panel" }, [
    el("h2", {}, [icon("file-text"), " MC Questions in Paper Order (2012–2023 & Sample Paper)"]),
    el("div", { class: "scroll", style: "margin-bottom:0;" }, el("table", { class: "grid" }, [
      el("thead", {}, el("tr", {}, [el("th", {}, "Paper"), el("th", {}, "Questions"), el("th", {}, "Details"), el("th", {}, "")])),
      el("tbody", {}, PAPER_ORDER.map((pid) => {
        const qs = QUESTIONS.filter((q) => q.year === pid).sort((a, b) => (a.qNum || 0) - (b.qNum || 0));
        const meta = PAPER_SETS.find((p) => p.id === pid);
        const hasPct = qs.some((q) => typeof q.pctCorrect === "number");
        const det = pid === "sp"
          ? "Full text MC · Worked explanations & why-not notes"
          : `${meta && meta.hasMap ? "Includes color Map Extract" : "Map PDF missing from source archive"}${hasPct ? " · Official HKEAA % correct" : ""}`;
        return el("tr", {}, [
          el("td", { style: "font-weight:600;" }, paperLabel(pid)),
          el("td", {}, el("span", { class: "tag comp" }, `${qs.length} Qs`)),
          el("td", { class: "muted", style: "font-size:.86rem;" }, det),
          el("td", {}, el("button", {
            type: "button", class: "btn small primary",
            onclick: () => {
              activeQuiz = { title: `${paperLabel(pid)} · MC Questions (${qs.length} Qs)`, mode: "paper", questions: qs, answers: {}, submittedAttempt: null };
              redraw();
              window.scrollTo({ top: 0, behavior: "smooth" });
            },
          }, [icon("player-play"), "Sit in order"])),
        ]);
      })),
    ])),
  ]);

  const byIssue = el("section", { class: "panel" }, [
    el("h2", {}, [icon("list"), " Quick-start by Issue"]),
    el("div", { class: "scroll", style: "margin-bottom:0;" }, el("table", { class: "grid" }, [
      el("thead", {}, el("tr", {}, [el("th", {}, "Issue"), el("th", {}, "Questions"), el("th", {}, "Key Focus"), el("th", {}, "")])),
      el("tbody", {}, compIssues.map((i) => {
        const cnt = QUESTIONS.filter((q) => q.issue === i.id).length;
        return el("tr", {}, [
          el("td", { style: "font-weight:600;" }, `${i.id} · ${i.short}`),
          el("td", {}, el("span", { class: i.id === "MAP" ? "tag gold" : "tag comp" }, `${cnt} Qs`)),
          el("td", { class: "muted", style: "font-size:.88rem;" }, i.skills.join(" · ")),
          el("td", {}, el("button", {
            type: "button", class: "btn small",
            onclick: () => {
              const picked = shuffle(QUESTIONS.filter((q) => q.issue === i.id));
              activeQuiz = { title: `${i.id} · ${i.short}`, mode: "practice", questions: picked, answers: {}, submittedAttempt: null };
              redraw();
              window.scrollTo({ top: 0, behavior: "smooth" });
            },
          }, [icon("player-play"), "Practise"])),
        ]);
      })),
    ])),
  ]);

  root.replaceChildren(
    el("h1", {}, [icon("pencil"), " Topic MC Practice"]),
    setup,
    byPaper,
    byIssue
  );
}
