# Anti-Fesal — Orange Web Design (design-web)

Demo design for Anti-Fesal (آنتي فصال): orange RTL Arabic marketplace UI with EN toggle,
dark/light mode, skeleton loading, AI chat assistant for search/comparisons, admin page,
delivery page, and seller assistant (AI marketing copy + auto-reply simulation).

## Status

- **Demo only.** All 17 listings, prices, grades, chat answers, admin stats, delivery
  stages and auto-replies are simulated demo data in memory. Nothing is sold, sent or
  saved; state resets on reload. AI accuracy is not measured here; the 0.80 confidence
  gate is shown as designed (below 0.80 = human review).
- Live preview (Vercel, SSO-protected, sign in to Vercel to open):
  https://anti-fesal-ko5x9088w-yussef2009s-projects.vercel.app

## Run locally

Serve this folder with any static server, e.g.:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Images are embedded

The GitHub connector used for this upload only pushes UTF-8 text files, so the 55 demo
JPG/SVG images are embedded as data URIs in `assets-data.js` (about 3.4 MB) and resolved
through `window.assetUrl(...)`. If you later push with normal git, you can restore an
`assets/` folder and point `assetUrl` back to file paths.

## Files

- `index.html` — pages and layout
- `style.css`, `features.css` — styling (light/dark, responsive laptop + mobile)
- `app.js`, `app2.js`, `features.js` — marketplace flows, chat, admin, delivery, seller assistant
- `assets-data.js` — embedded demo images
- `vercel.json` — static deployment config (framework: null)

Logo: clever fox price-tag mark (option 8), embedded in `logo-data.js` as data URIs; used in header, login and favicon.
Preview: https://anti-fesal-auwfdp8u3-yussef2009s-projects.vercel.app
