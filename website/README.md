# Hassan Transit Guide (React + Vite)

Mobile-first and desktop-responsive civic-service prototype for a **Local Public Transportation Information and Route Assistance System** serving **Hassan, Karnataka**.

> **Important:** All bus routes, stops, timings, fares, and service alerts in this prototype are **illustrative demo data**. No live GPS feeds or official KSRTC/RTO timetables are connected.  
> *"Route, fare, and timing information may change. Verify with the operator before travel."*

## Running Locally

```bash
cd website
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Frontend vs. Backend Separation

- [`src/frontend/`](./src/frontend) — All UI pages, reusable components, and CSS design tokens.
- [`src/backend/`](./src/backend) — All demo datasets (`data/`), route & fare calculation logic (`services/`), and session state store (`state/`).
- [`public/images/`](./public/images) — Local photographs of Hassan places and transit hubs.
- [`netlify.toml`](./netlify.toml) — Netlify build & SPA redirect configuration.
