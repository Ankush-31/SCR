import React, { createContext, useContext, useState } from 'react';
import {
  INITIAL_ALERTS,
  INITIAL_FARE_SLABS,
  INITIAL_REPORTS,
  INITIAL_ROUTES,
  INITIAL_STOPS,
} from '../data/hassanData';
import { TRANSLATIONS } from '../data/i18n';

const TransitContext = createContext(null);

export function TransitProvider({ children }) {
  const [lang, setLang] = useState('en');
  const [stops, setStops] = useState(INITIAL_STOPS);
  const [routes, setRoutes] = useState(INITIAL_ROUTES);
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);
  const [fareSlabs, setFareSlabs] = useState(INITIAL_FARE_SLABS);
  const [reports, setReports] = useState(INITIAL_REPORTS);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  // Shared journey query state
  const [journeyQuery, setJourneyQuery] = useState({
    fromId: 'new-ksrtc',
    toId: 'mce-college',
    preferredMode: 'All',
  });

  // Navigation state (hash/state-based SPA navigation so all links work without server rewrites)
  const [pageState, setPageState] = useState({
    page: 'home',
    routeId: null,
  });

  const navigate = (page, params = {}) => {
    setPageState({ page, routeId: params.routeId || null });
    window.scrollTo(0, 0);
  };

  // Admin & User actions operating on demo session state
  const addAlert = (newAlert) => {
    setAlerts((prev) => [
      {
        id: `alt-${Date.now()}`,
        active: true,
        updated: 'Demo Notice • Added just now (Admin UI)',
        ...newAlert,
      },
      ...prev,
    ]);
    setBannerDismissed(false);
  };

  const toggleAlertActive = (id) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, active: !a.active } : a)));
  };

  const toggleRouteActive = (id) => {
    setRoutes((prev) => prev.map((r) => (r.id === id ? { ...r, active: !r.active } : r)));
  };

  const addDemoRoute = (routeInput) => {
    const newId = routeInput.number.trim();
    setRoutes((prev) => [
      {
        id: newId,
        number: newId,
        name: routeInput.name.trim(),
        category: routeInput.category,
        fareRange: routeInput.fareRange || '₹10 – ₹20 (Demo)',
        frequency: 'Every ~25 mins (Demo est.)',
        durationMins: 22,
        accessible: Boolean(routeInput.accessible),
        active: true,
        operatorNote: 'Added via Admin UI Mockup (Demo)',
        stops: [
          { stopId: 'new-ksrtc', mins: 0, note: 'Demo origin' },
          { stopId: 'nr-circle', mins: 8, note: 'Central junction' },
          { stopId: 'old-bus-stand', mins: 16, note: 'Demo terminus' },
        ],
      },
      ...prev,
    ]);
  };

  const toggleStopFlag = (id, field) => {
    setStops((prev) => prev.map((s) => (s.id === id ? { ...s, [field]: !s[field] } : s)));
  };

  const submitIssueReport = (reportInput) => {
    const record = {
      id: `REP-${Math.floor(1050 + Math.random() * 8900)}`,
      status: 'Open',
      createdAt: 'Demo • Submitted just now',
      ...reportInput,
    };
    setReports((prev) => [record, ...prev]);
    return record;
  };

  const updateReportStatus = (id, status) => {
    setReports((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  const value = {
    lang,
    setLang,
    t: TRANSLATIONS[lang],
    stops,
    routes,
    alerts,
    fareSlabs,
    setFareSlabs,
    reports,
    bannerDismissed,
    setBannerDismissed,
    journeyQuery,
    setJourneyQuery,
    pageState,
    navigate,
    addAlert,
    toggleAlertActive,
    toggleRouteActive,
    addDemoRoute,
    toggleStopFlag,
    submitIssueReport,
    updateReportStatus,
  };

  return <TransitContext.Provider value={value}>{children}</TransitContext.Provider>;
}

export function useTransit() {
  const ctx = useContext(TransitContext);
  if (!ctx) throw new Error('useTransit must be used within TransitProvider');
  return ctx;
}
