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

## Deploy to GitHub Pages

### Option 1: Personal Site (`https://liuynnim.github.io`) — Recommended
1. Go to GitHub and create a new **public** repository named `liuynnim.github.io` (do **not** initialize with README).
2. Run the following commands inside `d:\my prj\cv-portfolio`:
   ```powershell
   git remote add origin https://github.com/liuynnim/liuynnim.github.io.git
   git branch -M main
   git push -u origin main
   ```
3. Go to **Repository Settings → Pages**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)` → Click **Save**.
4. Wait 1–2 minutes and visit `https://liuynnim.github.io`.

### Option 2: Project Site (`https://liuynnim.github.io/cv`)
1. Create a public repository named `cv` on GitHub.
2. Push this folder to `https://github.com/liuynnim/cv.git` and enable GitHub Pages on `main` / `/ (root)`.
3. Visit `https://liuynnim.github.io/cv`.
