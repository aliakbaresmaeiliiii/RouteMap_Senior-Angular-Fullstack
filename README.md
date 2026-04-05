# RouteMap — Senior Fullstack Roadmap

**RouteMap** is a structured learning path for developers who want to grow toward **senior full-stack** skills—with **Angular** on the frontend, **Node.js** on the backend, strong **SQL**, plus **OOP** and **algorithms**. The repo is organized so you always know *what to study* and *where to run code*, not just what to read.

If you landed here from GitHub: **everything lives under [`Senior-Fullstack-Roadmap/`](Senior-Fullstack-Roadmap/)**. Start there.

---

## What you get

| Area | What’s inside |
|------|----------------|
| **Frontend (Angular)** | Architecture, performance, RxJS notes + runnable examples |
| **Backend (Node.js)** | Auth, JWT, sessions + Express demos (e.g. refresh rotation) |
| **DB & SQL** | Interview-grade patterns (windows, CTEs, anti-joins, etc.) |
| **OOP & algorithms** | Small, runnable practice starters |
| **Resources** | Curated references and standards |
| **Presentations** | Share the roadmap as a **static deck** or a **modern Angular app** |

The goal is a repeatable loop: **read the track → open an example → change one thing → verify (tests or metrics) → write notes**.

---

## Repository layout

```
RouteMap_Senior-Angular-Fullstack/
└── Senior-Fullstack-Roadmap/     ← all roadmap content, docs, and code
    ├── Frontend-Angular/
    ├── Backend-NodeJS/
    ├── DB-Queries/
    ├── OOP/
    ├── Algorithms/
    ├── Resources/
    ├── Presentation/              ← static slideshow (Reveal.js), great for Firebase Hosting “as-is”
    └── Presentation-Angular/      ← Angular 21 deck (same story, richer UI)
```

For a short index of folders, see **[`Senior-Fullstack-Roadmap/README.md`](Senior-Fullstack-Roadmap/README.md)**.

---

## Quick start

1. Open **[`Senior-Fullstack-Roadmap/README.md`](Senior-Fullstack-Roadmap/README.md)** and pick a track (e.g. Frontend-Angular or Backend-NodeJS).
2. Go into that folder’s **README** and any **Examples** subfolders—each example should explain how to run it.
3. Optional: run the **Angular presentation** from `Senior-Fullstack-Roadmap/Presentation-Angular/` (`npm install` then `npm start`) for a slide-style tour with links to the repo.

---

## Presentations (share or deploy)

| Option | Folder | Best for |
|--------|--------|----------|
| Static deck | [`Senior-Fullstack-Roadmap/Presentation/`](Senior-Fullstack-Roadmap/Presentation/) | Zero build; drop into static hosting |
| Angular app | [`Senior-Fullstack-Roadmap/Presentation-Angular/`](Senior-Fullstack-Roadmap/Presentation-Angular/) | `ng build` → host the `dist/.../browser` output |

Details: **`Presentation/README.md`** and **`Presentation-Angular/README.md`**.

---

## Contributing

Improvements to notes, examples, and structure are welcome. See **[`Senior-Fullstack-Roadmap/CONTRIBUTING.md`](Senior-Fullstack-Roadmap/CONTRIBUTING.md)**.

---

## Attribution

If you reuse or adapt this roadmap, credit and a link back to this repository help others find the source. Add a `LICENSE` file in the repo root if you want a formal open-source license.
