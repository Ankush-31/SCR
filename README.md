# SCR — Hassan Transit Guide

**Hassan Transit Guide** is a civic-service public transportation information and route assistance prototype for **Hassan, Karnataka**, built with **React + Vite** in [`website/`](./website) alongside the existing Flutter starter project (`lib/`, `pubspec.yaml`, `android/`, `ios/`, `web/`).

- **Live GitHub Pages URL:** https://ankush-31.github.io/SCR/ (auto-updates on every push to `main`)
- **Live Netlify URL:** https://hassan-transit-guide.netlify.app
- **Detailed Architecture Guide:** [ARCHITECTURE.md](./ARCHITECTURE.md)

> **Demo Disclaimer:** *Route, fare, and timing information may change. Verify with the operator before travel.*  
> All schedules, routes, stops, fare slabs, and service alerts are clearly labelled **demo/sample data**. No live GPS feeds, external APIs, or external databases are connected.

---

## Frontend vs. Backend / Data Separation

To make the repository easy to understand, the web application in `website/src/` is cleanly divided into **Frontend** and **Backend (Client-Side Data & Logic)** folders:

| Layer | Folder | What It Contains |
| --- | --- | --- |
| **Frontend (UI & Presentation)** | [`website/src/frontend/`](./website/src/frontend) | React page views (`pages/`), reusable UI & map components (`components/`), civic design styles (`styles/index.css`) |
| **Frontend Static Assets** | [`website/public/`](./website/public) | Local Hassan place & transit photographs (`images/*.jpg`) and Netlify SPA redirect rule (`_redirects`) |
| **Backend / Data Layer (Client-Side Mock)** | [`website/src/backend/`](./website/src/backend) | Hassan demo datasets (`data/hassanData.js`), bilingual dictionary (`data/i18n.js`), route & fare calculation engine (`services/journeyPlanner.js`), and session CRUD state store (`state/TransitContext.jsx`) |
| **Build & Deployment Config** | [`website/`](./website) | `package.json`, `vite.config.js`, `netlify.toml` |
| **Flutter Starter App (Unchanged)** | `./lib`, `./pubspec.yaml`, `./web`, `./android`, `./ios` | Original starter Flutter project (`my_android_app`) kept unmodified |

See [ARCHITECTURE.md](./ARCHITECTURE.md) for a complete file-by-file breakdown.

---

## Running the Website Locally

```bash
cd website
npm install
npm run dev
```

To create a production build (`website/dist`):

```bash
cd website
npm run build
```
