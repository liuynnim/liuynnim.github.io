# Nguyễn Quang Minh — Interactive Developer CV

Online bilingual (VI / EN) interactive resume for **Nguyễn Quang Minh** — Fullstack Developer (`ReactJS`, `Next.js`, `TypeScript`, `ASP.NET Core`, `SQL Server`).

## Features

- **Developer / Interactive UI**: Terminal widget (`bash` & `profile.json` tabs), Command Palette (`Ctrl+K`), Dark/Light theme toggle.
- **Bilingual (VI | EN)**: Instant language switch persisted in `localStorage`.
- **Interactive Filtering**: Filter skills by category, click any tech pill to highlight & filter related projects across Work Experience and Featured Projects.
- **Print / Export PDF**: Dedicated `@media print` stylesheet produces a clean, ATS-friendly PDF resume.
- **Zero-build static site**: Pure HTML, CSS, and JavaScript — loads instantly and deploys directly to GitHub Pages.

## Project Structure

- `index.html` — Page layout & semantic structure
- `styles.css` — Dark/Light themes, responsive layout, and `@media print` stylesheet
- `data.js` — All bilingual CV content (edit this file to update your CV)
- `app.js` — Interactive filtering, i18n, theme switcher, and Command Palette
- `.nojekyll` — Tells GitHub Pages to serve static files directly
