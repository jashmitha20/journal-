# Burrow Notes

A cozy, offline-only journaling website. It unlocks only when you're offline.

Tagline: “A quiet corner for thoughts that bloom only offline.”

## Features
- Unlocks only when offline; shows a warm message when online
- Cream paper texture, soft handwritten vibe
- Muted pastel palette (beige, blush, sage, lilac)
- Auto-saves entries locally (no cloud, no login)
- Gentle animations (floating stars, candlelight flicker)
- Optional writing prompts
- Offline-ready via Service Worker (static files cached)

## Use locally
Just open `index.html` in your browser. For a smoother experience with the service worker, serve locally (any simple static server works).

- Python: `python -m http.server 5500`
- Node: `npx serve -p 5500`

Then visit http://localhost:5500 and toggle your connection offline to write.

## Privacy
All data is stored in your browser (localStorage). No tracking, no accounts, no network usage.
