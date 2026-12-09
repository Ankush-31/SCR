# Architecture & Data Separation Guide (`SCR` / Hassan Transit Guide)

This document clearly separates **Frontend** files (UI, layout, visuals, user interaction) from **Backend / Data** files (datasets, business calculations, and simulated server state) inside `website/`.

> **Note on Backend:** Hassan Transit Guide does not require an external server or database. Everything under `website/src/backend/` runs client-side in the browser using demo data so the site can be hosted as a fast, zero-backend static SPA on Netlify. If you later connect a real KSRTC/RTO API or database, you only need to replace the modules inside `website/src/backend/`.

---

## 1. Frontend Layer (`website/src/frontend/` & `website/public/`)

Responsible for rendering pages, styling, accessibility, responsive desktop/mobile layouts, and user inputs.

### Entry & Routing
- `website/index.html` — HTML document shell, Google Fonts (`Instrument Sans`, `Poppins`, `Source Code Pro`, `Noto Sans Kannada`), and root `#root` mount.
- `website/src/main.jsx` — React 18 root mount and global CSS import.
- `website/src/App.jsx` — Top-level client-side page switcher connecting all 10 routes (`home`, `results`, `routes`, `route-detail`, `stops`, `fares`, `tourist`, `alerts`, `help`, `admin`).

### Styles (`website/src/frontend/styles/`)
- `index.css` — Civic design tokens (deep navy `#0F294A`, civic green `#006C53`, saffron `#D97706`, surface `#F7F9FC`), responsive 7/5 desktop split grids, sticky panels, and mobile bottom navigation styles.

### Reusable UI Components (`website/src/frontend/components/`)
- `Layout.jsx` — Shared sticky header, desktop/mobile navigation, `English / ಕನ್ನಡ` toggle, active service alert banner, and civic footer.
- `MapPlaceholder.jsx` — OpenStreetMap / Leaflet-compatible schematic map component with clickable stop pins, route polylines, zoom controls, and coordinates readout.
- `DemoBadge.jsx` — Reusable `DemoBadge` and `DemoNotice` callout components.
- `StateBlocks.jsx` — Reusable `LoadingCards`, `EmptyState`, and `ErrorState` UI states.

### Page Views (`website/src/frontend/pages/`)
- `HomePage.jsx` — Hero banner with Hassan transit photo, large From/To Journey Planner, Popular Sample Trips, quick-access tiles, Heritage Trips strip, and hub map overview.
- `ResultsPage.jsx` — Journey options list with `Fastest`, `Lowest Fare`, `Bus`, `Auto`, `Taxi`, and `Accessible` filters plus `View on map` modal.
- `RoutesPage.jsx` — Searchable bus directory grouped into 5 categories with a desktop 7/5 split and sticky Vertical Stop Timeline.
- `RouteDetailPage.jsx` — Dedicated route detail view with stop-by-stop cumulative timeline and map preview.
- `StopsPage.jsx` — Nearby stops locator with area dropdown, browser geolocation prompt, `List + Map` / `Map Only` toggle, landmark thumbnails, and accessibility badges.
- `FaresPage.jsx` — Interactive Auto-rickshaw & Taxi fare calculator and tariff slab reference table.
- `TouristPage.jsx` — Day-trip cards for Belur, Halebidu, Shravanabelagola, Gorur Dam, Shettihalli Rosary Church, and Sakleshpur, plus etiquette & safety tips.
- `AlertsPage.jsx` — Service notices filterable by `Diversions`, `Weather`, `Closures`, and `Special Events`.
- `HelpSafetyPage.jsx` — Emergency contact placeholders, safety tips, FAQ accordion, and Issue Report form.
- `AdminPage.jsx` — UI-only admin mockup tabs for managing Routes, Stops, Alerts, Fares, and Reports (no real authentication).

### Static Public Assets (`website/public/`)
- `images/belur.jpg`, `halebidu.jpg`, `shravanabelagola.jpg`, `gorur.jpg`, `shettihalli.jpg`, `sakleshpur.jpg` — Tourist destination photographs.
- `images/ksrtc-bus-stand.jpg`, `railway-station.jpg`, `hassan-city-transit.jpg` — Hassan transit hub & street photographs.
- `_redirects` — Netlify SPA rewrite (`/* /index.html 200`).

---

## 2. Backend / Data Layer (`website/src/backend/`)

Responsible for storing structured demo data, translating labels, computing routes/fares, and managing in-memory CRUD updates.

### Datasets (`website/src/backend/data/`)
- `hassanData.js` — All structured transit & civic datasets:
  - `INITIAL_STOPS`: 11 Hassan bus stops with Kannada names, areas, landmarks, coordinates, served routes, accessibility/shelter flags, and image paths.
  - `INITIAL_ROUTES` & `ROUTE_CATEGORIES`: 10 sample bus routes across 5 categories with stop-by-stop minute offsets.
  - `INITIAL_FARE_SLABS`: Base fare, base km, per-km rate, and night multiplier for Auto, Hatchback Taxi, and Sedan Cab.
  - `INITIAL_ALERTS`: Sample diversion, weather, closure, and special-event notices.
  - `TOURIST_DESTINATIONS`: 6 regional day trips from Hassan with distances, durations, modes, departure windows, and tips.
  - `EMERGENCY_CONTACTS`, `HELP_FAQS`, `INITIAL_REPORTS`, `POPULAR_TRIPS`.
- `i18n.js` — `TRANSLATIONS` dictionary for English (`en`) and Kannada (`kn`) UI text.

### Business Logic / Routing & Fare Engine (`website/src/backend/services/`)
- `journeyPlanner.js` — Client-side computation service:
  - `haversineKm()`: Computes straight-line distance between stop coordinates.
  - `calculateEstimatedFare()`: Computes min/max fare estimates from `fareSlabs` and mode (`auto-day`, `auto-night`, `taxi-hatch`, `taxi-sedan`).
  - `buildJourneyOptions()`: Matches direct bus routes, 1-change transfer routes via Hassan hubs, auto-rickshaw, taxi, and short walking options.

### Session State & Mock API Store (`website/src/backend/state/`)
- `TransitContext.jsx` — React Context provider acting as the in-memory backend API for the prototype:
  - Exposes state (`stops`, `routes`, `alerts`, `fareSlabs`, `reports`, `lang`, `journeyQuery`, `pageState`).
  - Exposes mutation actions (`addAlert`, `toggleAlertActive`, `addDemoRoute`, `toggleRouteActive`, `toggleStopFlag`, `submitIssueReport`, `updateReportStatus`, `setFareSlabs`).
