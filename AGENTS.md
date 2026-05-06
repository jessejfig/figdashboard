# AGENTS.md

## Cursor Cloud specific instructions

This is a fully static web application (HTML + CSS + vanilla JS) with zero build dependencies. There is no package manager, no bundler, no framework, and no backend.

### Running the app

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173 in a browser. The app uses browser `localStorage` for all data persistence.

### Validation / Lint

The only automated check is the static validator:

```bash
python3 scripts/validate_static.py
```

This verifies HTML structure, checks that referenced assets exist, and confirms expected JS/CSS markers are present.

### Key facts

- No `node_modules`, no `package.json`, no build step.
- All app logic is in `app.js` (~836 lines of vanilla JS).
- All styles are in `styles.css` (~1406 lines).
- The only external resource loaded at runtime is Google Fonts (Inter) via CDN.
- Data is stored entirely in browser `localStorage` — no database or API calls.
- The Python validation script (`scripts/validate_static.py`) has no pip dependencies; it uses only the standard library.
