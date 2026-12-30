import { el, icon, hkToday, toast } from "./ui.js?v=2";
import { EXPLAIN_CARDS } from "./data/explain.js?v=2";
import { ALL_ISSUES, ISSUE_MAP } from "./syllabus.js?v=2";
import { loadState, markExplainRead, setSelectedModules } from "./store.js?v=2";
import { updateChrome } from "./chrome.js?v=2";

function dailyCardId(s) {
  const unread = EXPLAIN_CARDS.filter((c) => !s.explainRead.includes(c.id));
  const pool = unread.length ? unread : EXPLAIN_CARDS;
  const seed = hkToday().split("-").reduce((a, b) => a + Number(b), 0);
  return pool[seed % pool.length].id;
}

export function renderExplain(root, cardId) {
  const s = loadState();
  const redraw = () => renderExplain(root, cardId);

  if (cardId) {
    const card = EXPLAIN_CARDS.find((c) => c.id === cardId);
    if (!card) {
      root.replaceChildren(el("p", { class: "muted" }, "Card not found."), el("a", { href: "#/explain", class: "btn" }, "Back to Explain cards"));
      return;
    }
    const iss = ISSUE_MAP[card.issue];
    const read = s.explainRead.includes(card.id);
    const isDaily = dailyCardId(s) === card.id;
    const idx = EXPLAIN_CARDS.indexOf(card);
    const prev = idx > 0 ? EXPLAIN_CARDS[idx - 1] : null;
    const next = idx < EXPLAIN_CARDS.length - 1 ? EXPLAIN_CARDS[idx + 1] : null;

    const readBtn = el("button", {
      type: "button",
      class: read ? "btn done" : "btn primary",
      onclick: () => {
        const earned = markExplainRead(card.id, isDaily);
        updateChrome();
        toast(earned ? `Marked as read! +${earned} daily card pts` : "Marked as read");
        redraw();
      },
    }, [icon(read ? "check" : "circle-check"), read ? "Read" : (isDaily && s.explainDailyDate !== hkToday() ? "Mark as read (+300 pts)" : "Mark as read")]);

    root.replaceChildren(
      el("div", { class: "row", style: "margin-top:0;" }, [
        el("a", { href: "#/explain", class: "btn small" }, [icon("arrow-left"), "All cards"]),
        iss ? el("span", { class: iss.group === "Compulsory" ? "tag comp" : "tag elec" }, `${iss.id} · ${iss.short}`) : null,
        el("span", { class: "tag" }, card.pattern),
      ]),
      el("article", { class: "xcard" }, [
        el("h1", {}, `${card.ref}: ${card.pattern}`),
        el("section", { class: "xsec q" }, [
          el("h3", {}, [icon("help-circle"), " Exam Question"]),
          el("p", { style: "font-size:1.05rem;font-weight:500;" }, card.question),
        ]),
        el("section", { class: "xsec ans" }, [
          el("h3", {}, [icon("checklist"), " Key Marking Points"]),
          el("ul", {}, card.points.map((pt) => el("li", {}, pt))),
        ]),
        el("section", { class: "xsec exam" }, [
          el("h3", {}, [icon("bulb"), " Examiner’s Tip"]),
          el("p", {}, card.examinerTip),
        ]),
        el("div", { class: "row" }, [
          readBtn,
          prev ? el("a", { href: `#/explain/${prev.id}`, class: "btn small" }, [icon("chevron-left"), prev.issue]) : null,
          next ? el("a", { href: `#/explain/${next.id}`, class: "btn small" }, [next.issue, icon("chevron-right")]) : null,
        ]),
      ])
    );
    return;
  }

  // List view with filter chips (mirroring syssch/physics Explain page!)
  const selected = new Set(s.selectedModules || ALL_ISSUES.map((i) => i.id));
  const chips = el("div", { class: "chips" }, ALL_ISSUES.map((i) => {
    const on = selected.has(i.id);
    const cb = el("input", { type: "checkbox", checked: on });
    cb.addEventListener("change", () => {
      if (cb.checked) selected.add(i.id);
      else selected.delete(i.id);
      setSelectedModules([...selected]);
      redraw();
    });
    return el("label", { class: `chip${on ? " on" : ""}` }, [cb, `${i.id} · ${i.short}`]);
  }));

  const cardsToShow = EXPLAIN_CARDS.filter((c) => selected.has(c.issue));
  const list = el("section", { class: "panel" }, [
    el("div", { class: "panelhead" }, [
      el("h2", {}, [icon("book"), ` Paper 1 & 2 Explain Cards (${s.explainRead.length}/${EXPLAIN_CARDS.length} read)`]),
      el("button", {
        type: "button", class: "btn small",
        onclick: () => { setSelectedModules(ALL_ISSUES.map((i) => i.id)); redraw(); },
      }, "Show all"),
    ]),
    cardsToShow.length
      ? el("div", {}, cardsToShow.map((c) => {
          const done = s.explainRead.includes(c.id);
          return el("a", { href: `#/explain/${c.id}`, class: `cardrow${done ? " done" : ""}` }, [
            el("span", { class: "tick" }, done ? "✓" : "○"),
            el("span", { class: "ref" }, c.issue),
            el("span", { style: "font-weight:600;margin-right:.4rem;" }, c.pattern),
            el("span", { class: "snip" }, c.question),
          ]);
        }))
      : el("p", { class: "muted" }, "Select at least one module above to display cards."),
  ]);

  root.replaceChildren(
    el("h1", {}, [icon("book"), " Explain & Essay Cards"]),
    el("p", { class: "muted", style: "margin:-.3rem 0 .8rem;" }, "High-yield structured and short-essay frameworks modelled on SYSS Physics Explain cards. Tick the modules you are revising:"),
    chips,
    list
  );
}
