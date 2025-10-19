# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

Burrow Notes is a cozy, offline-only journaling web application that only unlocks when the user goes offline. It's built as a pure client-side application with no backend dependencies, using vanilla JavaScript, HTML, and CSS.

## Architecture

### Core Components
- **`index.html`**: Single-page application with two main views - online gate and offline editor
- **`app.js`**: Main application logic handling network state, localStorage, and autosave functionality
- **`styles.css`**: Complete styling with CSS custom properties and handwritten aesthetic
- **`sw.js`**: Service Worker for offline caching of static assets

### Data Flow
- **Network Detection**: Uses `navigator.onLine` and network events to toggle between gate/editor views
- **Storage**: All journal entries stored in browser localStorage with date-based keys (YYYY-MM-DD format)
- **Autosave**: Debounced input handler saves entries locally every 400ms
- **Prompts**: Random writing prompts generated from predefined array

### Key Features
- **Offline-first**: Application only functions when offline, showing a decorative gate when online
- **Local Storage**: All data persists in browser localStorage with keys `burrow-notes:entries` and `burrow-notes:currentDate`
- **Daily Entries**: Each journal entry is keyed by date, allowing multiple days of writing
- **Service Worker**: Caches static assets for true offline functionality

## Development Commands

### Local Development
Since this is a static web application, serve locally for proper Service Worker functionality:

```bash
# Python (if available)
python -m http.server 5500

# Node.js (if available)
npx serve -p 5500
```

Then visit http://localhost:5500 and toggle offline mode to test the application.

### Testing Offline Functionality
1. Start local server
2. Open browser DevTools → Network tab
3. Check "Offline" to simulate network disconnection
4. Refresh page to see editor interface
5. Toggle online/offline to test state transitions

## File Structure

```
burrow-notes/
├── index.html          # Main HTML with gate and editor sections
├── app.js             # Application logic and localStorage management
├── styles.css         # Complete styling with CSS variables and animations
├── sw.js              # Service Worker for offline asset caching
├── README.md          # Project documentation
└── .gitignore         # Git ignore patterns
```

## Development Notes

### State Management
The application has two primary states managed by network connectivity:
- **Online**: Shows decorative bunny illustration and offline prompt
- **Offline**: Shows functional journal editor with textarea and prompts

### Storage Schema
```javascript
// localStorage keys
'burrow-notes:entries'     // Object: { "YYYY-MM-DD": "entry text", ... }
'burrow-notes:currentDate' // String: currently selected date key
```

### CSS Architecture
- Uses CSS custom properties (`:root` variables) for consistent theming
- Handwritten font stack: "Segoe Print", "Bradley Hand", "Comic Sans MS", "Georgia", serif
- Color palette: beige, blush, sage, lilac with defined ink colors
- Responsive design with mobile-specific adjustments

### Service Worker Caching
- Cache name: `burrow-notes-v1`
- Cached assets: `./`, `index.html`, `styles.css`, `app.js`
- Strategy: Cache-first with network fallback

## Privacy and Offline Focus
- No external dependencies or CDN resources
- No network requests during normal operation
- All data remains in browser localStorage
- Application intentionally designed to encourage offline digital wellness