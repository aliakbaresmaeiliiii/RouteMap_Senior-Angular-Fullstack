# Presentation (Firebase Hosting)

This folder contains a static, “PowerPoint-like” slideshow for your roadmap.

## How it works
- Slides are built with **Reveal.js** (loaded from CDN).
- Firebase Hosting serves this folder as static files.
- Slide links point to your roadmap code on GitHub (using the `main` branch).

## Firebase Hosting steps
1. Install Firebase Tools:
   - `npm i -g firebase-tools`
2. Login:
   - `firebase login`
3. Initialize Hosting (run from repo root):
   - `firebase init hosting`
   - Choose `Use an existing project` (select your Firebase project).
4. Set the hosting `public` directory to:
   - `Senior-Fullstack-Roadmap/Presentation`
5. Deploy:
   - `firebase deploy --only hosting`

After deploy, Firebase prints a URL like:
- `https://<your-project-id>.web.app/`

## Files included
- `index.html` (slides + layout)
- `styles.css` (visual theme)

## Editing slides
- Update slide content directly inside `index.html`.

