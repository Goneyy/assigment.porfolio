# CET138 ePortfolio

This folder contains a complete, accessible ePortfolio for **CET138 Full Stack Development** with working demonstrations for:
- What is full stack development?
- HTML
- CSS
- Bootstrap Framework
- JavaScript

## How to deploy (UOS webspace)
1. Upload the **entire folder** `cet138_eportfolio/` (including subfolders) to your UOS webspace (e.g., via SFTP or your hosting manager).
2. Your public URL will look like: `https://yourid.yourdomain.edu/cet138_eportfolio/` (adjust to your UOS path).
3. Click `index.html`. Ensure all links work. Submit this public URL on Canvas as required. (Per the assignment: submit an accessible public link; do not modify files after the deadline.)

## Evidence mapping
- **Full Stack** → `pages/fullstack.html` describes client/server, databases, and how pieces interact.
- **HTML** → `pages/html-demo.html` shows semantic landmarks, an accessible form, and table with caption/thead/tbody.
- **CSS** → `pages/css-demo.html` shows Grid/Flexbox layout and live theming using CSS custom properties.
- **Bootstrap** → `pages/bootstrap-demo.html` uses Bootstrap 5 via CDN (grid, utilities, modal).
- **JavaScript** → `pages/js-demo.html` includes a localStorage-powered To‑Do app and a `fetch()` demo (loads `posts.json`).

## Accessibility notes
- Landmark elements, visible focus states, skip link, sufficient color contrast.
- ARIA attributes where appropriate (e.g., live region for fetch status).

## Local testing
If you open files directly from disk, some browsers restrict `fetch()` for local files. Use a simple server to test locally, e.g.:
```bash
cd cet138_eportfolio
python3 -m http.server 8000
# Open http://localhost:8000
```

## Customize
- Replace "Your Name" in page titles and header.
- Add your own screenshots or text in each section.
- You can augment the JavaScript demos with your own features to earn higher rubric marks.

© 2025 — You, CET138 ePortfolio
