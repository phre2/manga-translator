# Scanlate Studio

**Context-Aware Manga & Comic Page Translator**

A lightweight, zero-backend, client-side web application for **manga & comic page translation, bubble cleaning, and typesetting**. Built with pure HTML5, CSS3, and vanilla ES6+ JavaScript for instant static hosting on GitHub Pages.

## Features

- **Zero Build & Zero Backend:** Open `index.html` locally or host on GitHub Pages — no Node.js, npm, or server required.
- **Three Operating Modes:**
  1. **Context-Aware AI Translation (BYOK):** Bring your own free [Google AI Studio Gemini API key](https://aistudio.google.com/apikey) (stored strictly in `localStorage`). Sends the page image, reading direction (`RTL Manga` / `LTR Comic`), Series Context & Character Glossary, and Previous Page Summary in a single structured `generateContent` request (`gemini-3.5-flash-lite` default, `gemini-4-hydrogen`, `gemini-4-neon`, `gemini-helium`, dynamic model list refresh, or custom model ID).
  2. **Instant Demo Mode:** Click **Try Demo Page** in the top bar to procedurally generate a 3-panel black-and-white manga page with pre-analyzed bounding boxes and translations in English/Italian.
  3. **100% Offline Manual Editor:** Upload (`PNG`, `JPG`, `WEBP`), drag & drop, or paste (`Ctrl+V`) any page, then manually add, move, resize, clean bubbles, typeset text, and export without an API key.
- **WYSIWYG Bubble Cleaning & Auto-Fit Typesetting:** Bounded flood-fill bubble interior detection (preserving spiky/curved ink borders while erasing enclosed source text), smart word-boundary wrapping, and per-bubble auto-fit font sizing (`Comic Neue`, `Bangers`, `Noto Sans`, font size, line height, color, outline stroke).
- **Dual Theme & Bilingual UI:** Switch between **Clean White** and **AMOLED Dark** themes, and **EN / IT** interface languages (persisted in `localStorage`).
- **Series Continuity:** Save character speech styles, pronouns, honorifics, and recurring terms as `.json` presets, with automatic Previous Page Dialogue Summary carry-over.

## Keyboard Shortcuts

- `Ctrl+V` — Paste image from clipboard
- `Space + Drag` or `Middle-Click Drag` — Pan canvas
- `Mouse Wheel` — Zoom to cursor
- `Ctrl+Z` — Undo bounding box / bubble changes
- `Delete` / `Backspace` — Remove selected box

## Static Deployment (GitHub Pages)

1. Push `index.html`, `style.css`, `app.js`, and `README.md` to a GitHub repository.
2. Go to **Settings → Pages** and select your branch (`main`) and root (`/`).
3. Open your GitHub Pages URL — everything runs directly in the browser.

## License & Attribution

[![License: PolyForm Noncommercial 1.0.0](https://img.shields.io/badge/License-PolyForm%20Noncommercial%201.0.0-blue.svg)](https://polyformproject.org/licenses/noncommercial/1.0.0)
[![Content: CC BY-NC-SA 4.0](https://img.shields.io/badge/Content-CC%20BY--NC--SA%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

* **Source Code:** Licensed under the [PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0). You may inspect, fork, modify, and share this code for personal, educational, or noncommercial purposes, provided you keep the required attribution notice intact. Commercial use is strictly prohibited.
* **Data & Original Assets:** Licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).

**Required Notice:** `Copyright 2026 @phre — https://github.com/phre2/manga-translator`

