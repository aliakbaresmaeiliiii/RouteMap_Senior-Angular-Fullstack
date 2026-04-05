# Presentation (Angular)

Modern, interactive deck for the **Senior Fullstack Roadmap**. It mirrors the content from the static Firebase slideshow in `../Presentation/`, but runs as a real Angular app (keyboard navigation, progress UI, deep links to GitHub).

## Prereqs

- Node.js + npm (this repo was generated with **Angular 21**)

## Run locally

From this folder:

```bash
npm install
npm start
```

Then open `http://localhost:4200/`.

**Keyboard**

- `→` / `Space` / `Enter` / `PageDown`: next slide
- `←` / `PageUp`: previous slide
- `Home` / `End`: first / last slide

## Production build

```bash
npm run build
```

Angular writes output under `dist/Presentation-Angular/browser/` (exact folder name may vary slightly by CLI version).

## Deploy (static hosting)

Any static host works (Firebase Hosting, Netlify, Cloudflare Pages, etc.). Point the host’s **public** directory to the **browser** output folder from `ng build`.

Note: the older static deck in `../Presentation/` is still valid for “zero build” Firebase Hosting. This Angular app is for when you want a component-based, themeable presentation.

## Edit slides

Slide copy and links live in:

- `src/app/presentation/roadmap-slides.data.ts`

Visual styling:

- Global tokens + typography: `src/styles.scss`
- Layout + chrome: `src/app/presentation/roadmap-presentation.component.scss`
