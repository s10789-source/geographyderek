# Contributing

Thank you for helping improve **SYSS Geography Practice**. Small fixes and bug reports are welcome — especially for cropped question boundaries, answer-key accuracy, and missing reference materials.

## What You Can Report or Contribute

- **Wrong or clipped question crop** (missing diagram, legend, shared stimulus, or neighboring question leaking into an image).
- **Answer-key or `% correct` mismatch** (include the year, question number, and an official HKEAA or HOKSI reference).
- **Missing materials**, such as the **2020 Map Extract** (needed for 2020 Q1–Q6) or a clean unclipped **2024 HKDSE** source reference.
- **UI/accessibility fixes** or improved **Sample Paper / Explain Card** notes.

Use the repository's **Issues** tab and select the matching template so the year, question number, and source are clear.

## Guidelines

1. **No raw PDFs or credentials:** Do not commit full PDFs (`.pdf`), `.env` files, personal tokens, or API keys.
2. **Respect copyright:** Keep contributions strictly for non-commercial educational practice. All HKDSE past papers, map extracts, marking schemes, and statistics belong to the **Hong Kong Examinations and Assessment Authority (HKEAA)**. Do not add a blanket open-source license covering exam imagery.
3. **Verify sources:** When updating an answer key or `% correct` value in `js/data/questions.js` or `js/data/papers.js`, cite an official HKEAA marking scheme or HOKSI MC key table.
4. **Keep it static:** All code runs purely in the browser (HTML, CSS, vanilla ES modules) with no build step. Preview locally with `python3 -m http.server 8000` before opening a pull request.
5. **Cache-busting & `.nojekyll`:** Keep the empty `.nojekyll` file untouched. If you replace an image or script, bump the corresponding `?v=...` query parameter if needed so GitHub Pages visitors see the update.
