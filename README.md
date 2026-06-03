# 🎌 Devil's Anime — Anime Blog Website

A responsive multi-page anime blog website built with **Bootstrap 5**, featuring individual blog pages for popular anime series with episode arc summaries and story overviews.

---

## 📋 Features

- **Homepage** — Hero section with an anime card grid (6 per page, paginated)
- **12 Anime Blog Pages** — Individual pages for: One Piece, Naruto, Dragon Ball, Bleach, Death Note, JJK, Demon Slayer, Chainsaw Man, Hunter × Hunter, OPM, Solo Leveling, Tokyo Revengers, AOT
- **About Page** — Site description with team/vision/values cards
- **Contact Page** — Contact info and social media links
- **Pagination** — Two-page listing split across `index.html` and `page2.html`
- **Responsive Design** — Mobile-first layout using Bootstrap 5.3 grid
- **Custom CSS** — Glass-morphism navbar, hero sections with CSS variables, anime cards

---

## 🛠️ Tech Stack

| Layer     | Technology                     |
|-----------|--------------------------------|
| Markup    | HTML5 (semantic)               |
| Styling   | Bootstrap 5.3.3 + Custom CSS   |
| Fonts     | Google Fonts — Inter           |
| Scripts   | Bootstrap 5 Bundle (CDN)       |
| Tooling   | Node.js generator script       |

> **No build step required.** Open `index.html` in any browser.

---

## 🚀 Getting Started

### Open Locally

```bash
git clone https://github.com/<your-username>/devils-anime.git
cd devils-anime

# Open in browser (macOS)
open index.html

# Open in browser (Linux)
xdg-open index.html

# Open in browser (Windows)
start index.html
```

Or use VS Code Live Server extension for hot-reload during development.

---

## 📁 Project Structure

```
devils-anime/
├── index.html              # Homepage (Collection 1 — 6 anime cards)
├── page2.html              # Page 2 (Collection 2 — 6 more anime cards)
├── about.html              # About the site
├── contact.html            # Contact information
│
├── — Anime Blog Pages ──────────────────────────────────────
├── onepiece.html
├── naruto.html
├── dragon.html
├── bleach.html
├── death-note.html
├── jjk.html
├── demon.html
├── chainsaw.html
├── hunter.html
├── opm.html
├── solo-leveling.html
├── tokyo.html
│
├── css/
│   └── style.css           # Custom styles (CSS variables, components)
│
├── accest/                 # Image assets
│   ├── bg.jpg              # Hero background
│   ├── pngwing.com.png     # Site logo
│   ├── one-piece.jpg
│   ├── naruto.jpg
│   ├── dragon-ball.jpg
│   ├── bleach.jpg
│   ├── death-note.jpg
│   ├── jjk.jpg
│   ├── demon.jpg
│   ├── chainsaw.jpg
│   ├── hunter.jpg
│   ├── opm.jpg
│   ├── solo-leveling.jpg
│   ├── tokyo revengers.jpg
│   └── aot.jpg
│
└── tools/
    └── generate-modern-ui.js  # Node.js page generator script
```

---

## 🔧 Tools — Page Generator

A Node.js script is included to generate new anime pages:

```bash
# Requires Node.js installed
node tools/generate-modern-ui.js
```

Edit the `anime` array in the script to add new series entries.

---

## 🎨 CSS Design System

Custom CSS variables defined in `css/style.css`:

| Variable        | Value       | Usage                    |
|-----------------|-------------|--------------------------|
| `--primary`     | `#5b6cff`   | Buttons, active states   |
| `--accent`      | `#11b8a6`   | Focus rings, highlights  |
| `--ink`         | `#172033`   | Body text                |
| `--muted`       | `#637083`   | Secondary text           |
| `--radius`      | `1.35rem`   | Card border radius       |

---

## 📄 Pages Overview

| Page | URL | Description |
|------|-----|-------------|
| Home | `index.html` | Landing page with featured anime grid |
| Page 2 | `page2.html` | Second listing page |
| About | `about.html` | Site mission and team |
| Contact | `contact.html` | Contact details and social links |
| Anime × 12 | `*.html` | Individual blog posts per series |

---

## 📝 License

This project is for educational and portfolio purposes.
