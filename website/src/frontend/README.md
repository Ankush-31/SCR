# Frontend Layer (`website/src/frontend/`)

Contains **only the user interface, layout, styling, and interactive components** of Hassan Transit Guide:

- `styles/index.css` — Civic color tokens, typography (`Instrument Sans`, `Poppins`, `Source Code Pro`, `Noto Sans Kannada`), and responsive layouts.
- `components/` — Reusable UI building blocks (`Layout.jsx`, `MapPlaceholder.jsx`, `DemoBadge.jsx`, `StateBlocks.jsx`).
- `pages/` — All 10 screen views (`HomePage`, `ResultsPage`, `RoutesPage`, `RouteDetailPage`, `StopsPage`, `FaresPage`, `TouristPage`, `AlertsPage`, `HelpSafetyPage`, `AdminPage`).

All data, route calculations, and session mutations are imported cleanly from [`../backend/`](../backend).
