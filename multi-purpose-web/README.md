# MULTI-PURPOSE Web

102 tools and games in one website for phone and PC, by **SSXDE_Dler**.

Sections: Students, Games, Fun & play, Money, Everyday, Health, Time and Tools.
Examples: semester manager, e-teacher, formula library, graph plotter, budget planner, Makan Split, Kancil Quest, Kingdom Clash, Sudoku, Quotient IQ Test, Pocket Studio and more.

## Run it

It is a plain static site with no build step needed to view it.

- **GitHub Pages:** Settings → Pages → Deploy from branch → `main` / root. The site appears at `https://<username>.github.io/multi-purpose-web/`.
- **On your PC:** run `python -m http.server` in this folder and open http://localhost:8000.

## How it is organised

| Path | What it is |
|---|---|
| `index.html` | Home page: tool list, search, recents, light/dark theme. Each tool opens in a frame. |
| `apps/*.html` | One page per tool. |
| `apps/kit.css`, `apps/kit.js` | Shared styles and helpers. |
| `apps/game.js`, `mathx.js`, `rich.js`, `elements.js` | Game helpers, safe maths parser, notes/AI helpers, periodic table data. |
| `tools/*.part.html` | Source for most tool pages. `python3 build_tools.py` rebuilds `apps/` from them. |

## Outside Claude

Saved data uses the browser's local storage. Features that use Claude AI (E-Teacher, AI Trivia, AI flashcards and summaries) only work when the site is opened as a Claude artifact; everything else works anywhere.
