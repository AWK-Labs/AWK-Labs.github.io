# Alexander Kennedy — Personal portfolio

A lightweight, static professional portfolio balancing public service, civic leadership and technology. The design draws on a warm editorial palette with a navy and pine-teal accent, serif headlines, responsive layouts and a light/dark theme toggle.

## Files
- `index.html` — Public biography, selected legislative work with bill records, civic roles, career timeline, projects and contact.
- `assets/portfolio.css` — Theme tokens, layouts, typography and responsive styles.
- `assets/portfolio.js` — Accessible mobile navigation, theme preference and section highlighting.
- `favicon.svg` — Monogram.
- `.nojekyll` — Serve static files directly on GitHub Pages.

## Preview locally
Open `index.html` directly in a browser or run:
```sh
python -m http.server 8000
```
Then visit http://localhost:8000.

## Publish
GitHub Pages deploys the `main` branch from its root automatically. The current redesign may be developed on a separate branch for review before merging. The public site is https://awk-labs.github.io/.

## Maintenance
- Edit the canonical CSS and JavaScript under `assets/`. When making changes to either asset, update its `?v=` value in `index.html` to a new version (for example, the date or revision number) so browsers load the corresponding revision. The root `styles.css` and `script.js` are retained for compatibility with cached older pages; do not use them for new edits.
- Keep personal contact details limited to the intended email and public profile links.
- Add original photographs and real project screenshots when available; illustrations are labeled.
- Add a writing section when there are original articles ready to publish.
- Keep bill summaries accurate, linked to public records, and distinguish legislative aide support from a bill sponsor's work.
- No backend, runtime packages or build command are required.
