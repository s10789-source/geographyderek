import { el, icon, fmtDate, toast } from "./ui.js?v=2";
import { loadState, getMistakeIds, getStatsByIssue, resetAllData } from "./store.js?v=2";
import { QUESTIONS } from "./data/questions.js?v=2";
import { EXPLAIN_CARDS } from "./data/explain.js?v=2";
import { ISSUE_MAP } from "./syllabus.js?v=2";
import { renderQuestionCard } from "./quiz.js?v=2";
import { updateChrome } from "./chrome.js?v=2";

export function renderHistory(root, reviewId) {
  const s = loadState();

  if (reviewId) {
    const att = s.attempts.find((a) => a.id === reviewId);
    if (!att) {
      root.replaceChildren(el("p", { class: "muted" }, "Attempt not found."), el("a", { href: "#/history", class: "btn" }, "Back to My Results"));
      return;
    }
    const qMap = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));
    const pct = att.total ? Math.round((att.score / att.total) * 100) : 0;
    const nodes = [
      el("div", { class: "row", style: "margin-top:0;justify-content:space-between;" }, [
        el("div", {}, [
          el("h1", { style: "margin:.2rem 0;" }, att.title),
          el("p", { class: "muted", style: "margin:0;font-size:.9rem;" }, `${fmtDate(att.createdAt)} · ${att.score}/${att.total} (${pct}%) · +${att.pts} pts`),
        ]),
        el("a", { href: "#/history", class: "btn small" }, [icon("arrow-left"), "Back to My Results"]),
      ]),
    ];
    att.qIds.forEach((qid, idx) => {
      const q = qMap[qid];
      if (!q) return;
      nodes.push(renderQuestionCard(q, idx, {
        selected: att.answers[qid] || "",
        locked: true,
        liked: s.likes.includes(qid),
      }));
    });
    root.replaceChildren(...nodes);
    return;
  }

  const totalQ = s.attempts.reduce((n, a) => n + a.total, 0);
  const totalRight = s.attempts.reduce((n, a) => n + a.score, 0);
  const acc = totalQ ? Math.round((totalRight / totalQ) * 100) : null;
  const mistakes = getMistakeIds().length;
  const byIssue = getStatsByIssue(QUESTIONS);

  const statGrid = el("div", { class: "statgrid" }, [
    el("div", { class: "statcard" }, [el("div", { class: "statval" }, s.points.toLocaleString()), el("div", { class: "statlabel" }, "Total points")]),
    el("div", { class: "statcard" }, [el("div", { class: "statval" }, String(s.attempts.length)), el("div", { class: "statlabel" }, "Sets done")]),
    el("div", { class: "statcard" }, [el("div", { class: "statval" }, String(totalQ)), el("div", { class: "statlabel" }, "Questions answered")]),
    el("div", { class: "statcard" }, [el("div", { class: "statval" }, acc !== null ? `${acc}%` : "—"), el("div", { class: "statlabel" }, "% correct")]),
    el("div", { class: "statcard" }, [el("div", { class: "statval" }, String(mistakes)), el("div", { class: "statlabel" }, "Mistakes waiting")]),
    el("div", { class: "statcard" }, [el("div", { class: "statval" }, `${s.explainRead.length}/${EXPLAIN_CARDS.length}`), el("div", { class: "statlabel" }, "Explain cards read")]),
  ]);

  const areasPanel = el("section", { class: "panel" }, [
    el("h2", {}, [icon("chart-bar"), " Accuracy by Issue (weakest first)"]),
    byIssue.length
      ? el("table", { class: "grid areas" }, [
          el("thead", {}, el("tr", {}, [el("th", {}, "Issue"), el("th", {}, "Correct"), el("th", {}, "Bar"), el("th", {}, "")])),
          el("tbody", {}, byIssue.map((row) => {
            const pct = Math.round((row.right / row.total) * 100);
            const cls = pct >= 75 ? "high" : pct >= 50 ? "mid" : "low";
            const iss = ISSUE_MAP[row.issue];
            return el("tr", {}, [
              el("td", { style: "font-weight:500;" }, iss ? `${iss.id} · ${iss.short}` : row.issue),
              el("td", { class: "nowrap" }, `${row.right}/${row.total} (${pct}%)`),
              el("td", { class: "barcell" }, el("div", { class: "bar-wrap" }, el("span", { class: `bar ${cls}`, style: `width:${pct}%` }))),
              el("td", {}, el("a", { href: `#/practise?issue=${row.issue}`, class: "btn small" }, "Practise")),
            ]);
          })),
        ])
      : el("p", { class: "muted" }, "Complete a practice set to see your strengths and weaknesses by Issue."),
  ]);

  const historyPanel = el("section", { class: "panel" }, [
    el("div", { class: "panelhead" }, [
      el("h2", {}, [icon("history"), " Recent Attempts"]),
      s.attempts.length || s.points
        ? el("button", {
            type: "button", class: "btn danger small",
            onclick: () => {
              if (confirm("Clear all local practice history, bookmarks, and points from this browser?")) {
                resetAllData();
                updateChrome();
                toast("Local progress cleared");
                renderHistory(root);
              }
            },
          }, [icon("trash"), "Reset local data"])
        : null,
    ]),
    s.attempts.length
      ? el("div", { class: "scroll", style: "margin-bottom:0;" }, el("table", { class: "grid" }, [
          el("thead", {}, el("tr", {}, [el("th", {}, "Date"), el("th", {}, "Set"), el("th", {}, "Score"), el("th", {}, "Points"), el("th", {}, "")])),
          el("tbody", {}, s.attempts.map((a) => {
            const pct = a.total ? Math.round((a.score / a.total) * 100) : 0;
            return el("tr", {}, [
              el("td", { class: "muted nowrap", style: "font-size:.86rem;" }, fmtDate(a.createdAt)),
              el("td", { style: "font-weight:500;" }, a.title),
              el("td", { class: "nowrap" }, `${a.score}/${a.total} (${pct}%)`),
              el("td", { class: "nowrap" }, `+${a.pts}`),
              el("td", {}, el("a", { href: `#/review/${a.id}`, class: "btn small" }, "Review")),
            ]);
          })),
        ]))
      : el("p", { class: "muted" }, "No practice sets completed yet. Head to Practise to start!"),
  ]);

  root.replaceChildren(
    el("h1", {}, [icon("chart-bar"), " My Results & Progress"]),
    el("p", { class: "muted", style: "margin:-.3rem 0 .8rem;" }, "All progress is stored privately in your browser’s local storage — no account required."),
    statGrid,
    areasPanel,
    historyPanel
  );
}
