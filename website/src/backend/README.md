# Backend / Data Layer (`website/src/backend/`)

Contains **all demo datasets, business calculations, and simulated session state** (no external server or database is required):

- `data/hassanData.js` — Stops, bus routes, fare slabs, service alerts, tourist destinations, emergency placeholders, FAQs, and sample reports.
- `data/i18n.js` — English (`en`) and Kannada (`kn`) UI string translations.
- `services/journeyPlanner.js` — Distance (`haversineKm`), fare estimation (`calculateEstimatedFare`), and route-matching (`buildJourneyOptions`) logic.
- `state/TransitContext.jsx` — Client-side state store & mock CRUD actions (`addAlert`, `addDemoRoute`, `submitIssueReport`, `updateReportStatus`, etc.).

To connect a live backend or database later, replace the data loaders and mutation handlers here without rewriting the UI components in [`../frontend/`](../frontend).
