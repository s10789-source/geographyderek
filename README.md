# SYSS Geography Practice

A lightweight, static HKDSE Geography revision website built for fast multiple-choice practice, map-extract lookup, answer-key checking, and essay-framework review — hosted on GitHub Pages with no backend or sign-in required.

**Live site:** [https://s10789-source.github.io/geographyderek/](https://s10789-source.github.io/geographyderek/)

---

## Features

- **407 MC practice questions**
  - **380 individually cropped exam MC questions** from HKDSE Paper 1 Section A (**2012–2023**: 40 questions/year for 2012–2018, 20 questions/year for 2019–2023), isolated per question with its own figure, table, or shared stimulus block.
  - **27 worked Sample Paper (`sp`) MC questions** in text format with step-by-step explanations and distractor notes.
  - Filtered by year or syllabus unit: `MAP` (83), `C1` (47), `C2` (45), `C3` (48), `C4` (46), `C5` (48), `C6` (46), and `C7` (44).
- **11 colour Map Extracts** (`img/papers/<year>/map.webp`) covering 2012–2019 and 2021–2023 for side-by-side mapwork questions.
- **MC Answer Key Checkers (2012–2025)** covering all 14 HKDSE exam years (40-item checkers for 2012–2018; 20-item checkers for 2019–2025), alongside a past paper index linking to official HKEAA documents, Level 5 exemplars, and public study resources for 2012–2025, Practice Paper (`pp`), and Sample Paper (`sp`).
- **Official candidate `% correct` statistics** for **180 questions** across 7 years (`2014`, `2018`, `2019`, `2020`, `2021`, `2022`, `2023`).
- **11 Explain & Essay Cards** covering Compulsory Issues 1–7 (`P1 Sec B/C/D`) and Electives 1–4 (`P2 Sec E/F`).
- **Local browser progress tracking** — attempts, scores, accuracy by issue, history, and light/dark theme preferences are saved locally in your browser via `localStorage` (no account or server needed).

## Question Bank & Answer-Key Sources

| Source | Coverage |
| --- | --- |
| Official HKEAA Marking Schemes | 2012, 2014, 2016, 2018–2023 |
| [HOKSI MC Keys](https://hoksiresources.com/en/articles/hkdse-geo-suggested-solutions-to-past-papers-all-year-mc) | 2013, 2015, 2017 (and checker verification) |
| Public subject & resource portals | [HKEAA](https://www.hkeaa.edu.hk/en/hkdse/hkdse_subj.html?A2&2&13), [dsepp.com](https://dsepp.com/), [dse247.com](https://dse247.com/subject/geography/) |

## Known Gaps

- **2020 Map Extract missing:** The 2020 Map Extract PDF was absent from the source archive, so **2020 Q1–Q6** do not have an attached colour map extract.
- **2024 HKDSE image MC omitted:** The source 2024 PDF scan had clipped margins, so image-based MC questions are excluded. The **2024 MC Answer Key Checker**, assessment framework link, and HKEAA Level 5 exemplar link are still included.
- **2025 HKDSE & Practice Paper (`pp`):** Indexed with official HKEAA references (plus the 2025 MC Answer Key Checker), without cropped interactive question images.
- **Worked explanations scope:** Step-by-step written explanations are currently included for the 27 Sample Paper questions; 2012–2023 exam questions show verified answer keys (and HKEAA `% correct` where available).

## Repository Structure

```text
.
├── .github/ISSUE_TEMPLATE/   # Lightweight issue forms (crop/key fixes & missing materials)
├── .gitignore
├── .nojekyll                 # Disables Jekyll so static assets serve directly on GitHub Pages
├── CONTRIBUTING.md
├── README.md
├── css/
│   ├── app.css
│   └── style.css
├── favicon.svg
├── img/papers/<year>/        # 2012–2023 cropped MC images (qXX.webp) & 11 colour maps (map.webp)
├── index.html                # Single-page entry point
└── js/
    ├── app.js                # Router & footer credits
    ├── chrome.js             # Shared navigation/UI chrome
    ├── explain.js            # Explain & Essay Cards view
    ├── history.js            # Attempt history view
    ├── home.js               # Landing page & dashboard
    ├── papers.js             # Past paper index & MC Answer Key Checker
    ├── quiz.js               # Interactive MC quiz & map viewer
    ├── reference.js          # Quick geography reference
    ├── store.js              # Local browser persistence (localStorage)
    ├── syllabus.js           # EDB/HKEAA 2022–2025 syllabus data
    ├── theme.js              # Theme toggle
    ├── ui.js                 # DOM/icon helpers
    └── data/
        ├── explain.js        # 11 Explain & Essay Cards
        ├── papers.js         # 2012–2025, PP, SP metadata & answer keys
        └── questions.js      # 407 MC question records & pctCorrect stats
```

## Local Preview

Because the app uses ES modules (`<script type="module">`), open it through a local static HTTP server rather than `file://`:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000/` in your browser.

## Deployment

This site deploys directly as a static site via **GitHub Pages** from the `main` branch root (`/`). The empty `.nojekyll` file at the repository root disables Jekyll processing so all files and directories serve verbatim.

When updating JS/CSS or question images, bump the `?v=...` cache-busting query string where referenced so returning browsers load the latest assets immediately.

## Credits

- **Design & layout** adapted from Cheung Shi's SYSS Physics ([syssch/physics](https://github.com/syssch/physics) & [syssch.github.io](https://syssch.github.io/)).
- **Curriculum framework:** EDB / HKEAA HKDSE Geography Curriculum & Assessment Guide (2022–2025).

## Copyright & Disclaimer

This project is intended solely for **non-commercial educational practice**. All HKDSE past paper questions, map extracts, marking schemes, exemplars, and candidate statistics remain the copyright and property of the **Hong Kong Examinations and Assessment Authority (HKEAA)** and their respective rights holders. No open-source license is applied to exam-page imagery or third-party past paper materials.

If you are a rights holder and would like any material modified or removed, please open an issue on this repository and it will be addressed promptly.
