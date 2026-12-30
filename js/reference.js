// Pull-out HKDSE Geography Skills & Data sheet (mirroring SYSS Physics Constants drawer)
import { el, icon } from "./ui.js?v=2";

const SECTIONS = [
  {
    title: "Exam Format (2025 HKDSE Framework)",
    rows: [
      ["Paper 1 (75%)", "2¾ hrs · Compulsory Part", "Sec A: MC (20%) · Sec B: Fieldwork (15%) · Sec C: 2 of 4 Data/Skill Qs (30%) · Sec D: 1 of 3 Essays (10%)"],
      ["Paper 2 (25%)", "1¼ hrs · Elective Part", "Sec E: 1 of 4 Data/Skill Qs (15%) · Sec F: 1 of 4 Essays (10%)"],
      ["2025 Fieldwork Focus", "3 designated modules", "Disappearing Green Canopy · Climate Change · Changing Industrial Location"],
    ],
  },
  {
    title: "Map Scales & Calculations",
    rows: [
      ["1 : 20,000 Map", "1 cm = 200 m (0.2 km)", "1 grid square (5 cm × 5 cm) = 1 km²"],
      ["1 : 5,000 Map", "1 cm = 50 m (0.05 km)", "Detailed urban/coastal fieldwork extract"],
      ["Gradient", "VI ÷ HE", "Vertical Interval (m) ÷ Horizontal Equivalent (m), written as 1 : n"],
      ["Vertical Exaggeration", "VS ÷ HS", "Example: VS 1:10,000 & HS 1:20,000 → VE = 2×"],
      ["Whole-circle Bearing", "Clockwise from North", "N = 0°/360° · E = 90° · S = 180° · W = 270°"],
    ],
  },
  {
    title: "Command Words",
    rows: [
      ["Describe", "State WHAT you see / pattern", "Include trend, numbers, direction, spatial distribution; no reasons needed."],
      ["Explain / Account for", "Give REASONS (WHY / HOW)", "Link cause → process → effect with geographical terms."],
      ["Compare", "Similarities AND differences", "Use paired comparative words (whereas, higher than, both)."],
      ["Assess / Evaluate", "Weigh pros & cons + stand", "Give balanced arguments, criteria, and a reasoned judgement."],
    ],
  },
  {
    title: "River & Coastal Fieldwork",
    rows: [
      ["River Velocity", "Float / flowmeter", "Measure time over known distance (v = d/t); repeat ≥3 times for mean."],
      ["Cross-sectional Area", "Width × mean depth", "A = w × d̄; discharge Q = A × v (m³/s)."],
      ["Sediment Analysis", "Power's roundness / ruler", "Measure long axis (a-axis) and roundness downstream."],
      ["Sampling Methods", "Random · Systematic · Stratified", "Avoid bias; justify spacing along transect."],
    ],
  },
  {
    title: "Key Relief & Drainage Patterns",
    rows: [
      ["Contours close together", "Steep slope", "Concave = close at top, wide at bottom; Convex = opposite."],
      ["V-shape pointing uphill", "Valley / river channel", "V-shape pointing downhill = Spur."],
      ["Radial drainage", "Central highland / peak", "Streams radiate outwards in all directions."],
      ["Trellis drainage", "Alternating hard & soft rock", "Tributaries join main river nearly at right angles."],
      ["Dendritic drainage", "Uniform rock resistance", "Tree-branch pattern on gentle slopes."],
    ],
  },
];

let drawerEl = null;

export function mountRefSheet() {
  if (drawerEl) return drawerEl;
  const KEY = "geog_ref_open";
  const body = el("div", { class: "cst-body" });
  for (const s of SECTIONS) {
    body.append(el("div", { class: "cst-sec" }, s.title));
    const tbl = el("table", { class: "cst-table" });
    for (const [name, val, note] of s.rows) {
      tbl.append(el("tr", {}, [
        el("td", { class: "cst-name" }, name),
        el("td", { class: "cst-val" }, [el("strong", {}, val), note ? el("span", { class: "cst-note" }, note) : null]),
      ]));
    }
    body.append(tbl);
  }
  const toggle = (open) => {
    drawerEl.classList.toggle("open", open);
    tab.setAttribute("aria-expanded", String(open));
    try { localStorage.setItem(KEY, open ? "1" : "0"); } catch (e) {}
  };
  const tab = el("button", {
    type: "button", class: "cst-tab", "aria-expanded": "false", "aria-label": "Skills and data sheet",
    onclick: () => toggle(!drawerEl.classList.contains("open")),
  }, [el("span", {}, "Skills & Data")]);
  const panel = el("aside", { class: "cst-panel", "aria-label": "HKDSE Geography Skills & Data" }, [
    el("div", { class: "cst-head" }, [
      el("strong", {}, [icon("compass"), " Geo Skills & Data"]),
      el("button", { type: "button", class: "cst-close", "aria-label": "Close", onclick: () => toggle(false) }, "×"),
    ]),
    body,
  ]);
  drawerEl = el("div", { class: "cst" }, [tab, panel]);
  document.body.append(drawerEl);
  try { if (localStorage.getItem(KEY) === "1") toggle(true); } catch (e) {}
  return drawerEl;
}

export function setRefSheetVisible(show) {
  if (!show && drawerEl) { drawerEl.hidden = true; return; }
  if (show) { mountRefSheet().hidden = false; }
}
