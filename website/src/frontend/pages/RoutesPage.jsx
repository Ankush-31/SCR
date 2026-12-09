import React, { useMemo, useState } from 'react';
import { Accessibility, ArrowRight, Search } from 'lucide-react';
import { useTransit } from '../../backend/state/TransitContext';
import { ROUTE_CATEGORIES } from '../../backend/data/hassanData';
import { EmptyState } from '../components/StateBlocks';
import { MapPlaceholder } from '../components/MapPlaceholder';

export function RoutesPage() {
  const { routes, stops, lang, navigate } = useTransit();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [accessibleOnly, setAccessibleOnly] = useState(false);
  const [selectedRouteId, setSelectedRouteId] = useState(routes[0]?.id || '101');

  const stopMap = useMemo(() => Object.fromEntries(stops.map((s) => [s.id, s])), [stops]);

  const filteredRoutes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return routes.filter((route) => {
      if (!route.active) return false;
      if (categoryFilter !== 'All' && route.category !== categoryFilter) return false;
      if (accessibleOnly && !route.accessible) return false;
      if (!q) return true;
      const stopMatch = route.stops.some((st) =>
        (stopMap[st.stopId]?.name || '').toLowerCase().includes(q)
      );
      return (
        route.number.toLowerCase().includes(q) ||
        route.name.toLowerCase().includes(q) ||
        route.category.toLowerCase().includes(q) ||
        stopMatch
      );
    });
  }, [routes, search, categoryFilter, accessibleOnly, stopMap]);

  const selectedRoute =
    filteredRoutes.find((r) => r.id === selectedRouteId) || filteredRoutes[0] || null;

  const selectedRoutePath = useMemo(() => {
    if (!selectedRoute) return [];
    return selectedRoute.stops.map((st) => stopMap[st.stopId]).filter(Boolean);
  }, [selectedRoute, stopMap]);

  const badgeStyleForRoute = (route) => {
    if (route.category === 'Tourist Connections') return { bg: '#FEF3C7', color: '#78350F' };
    if (route.category === 'Railway Station Routes') return { bg: '#006C53', color: '#FFFFFF' };
    return { bg: '#0F294A', color: '#FFFFFF' };
  };

  return (
    <div className="main-content container">
      {/* Page Title & Search Bar (Matches Desktop Reference) */}
      <section
        className="section-block"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4, flexWrap: 'wrap' }}>
            <h1 className="section-title" style={{ fontSize: '1.85rem' }}>
              Hassan Bus Routes
            </h1>
            <span className="badge badge-saffron">Demo data</span>
          </div>
          <p className="section-desc">
            Browse local city, college, railway, hospital, and KSRTC tourist connections.
          </p>
        </div>

        <div style={{ width: '100%', maxWidth: 420 }}>
          <label className="field-group" htmlFor="routes-search-input">
            <span className="sr-only">Search by route number, stop, or destination</span>
            <div style={{ position: 'relative' }}>
              <Search
                size={18}
                color="#44474e"
                style={{ position: 'absolute', left: 13, top: 13, pointerEvents: 'none' }}
                aria-hidden="true"
              />
              <input
                id="routes-search-input"
                type="search"
                className="input-control"
                style={{ paddingLeft: 40 }}
                placeholder="Search by route number, stop, or destination"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </label>
        </div>
      </section>

      {/* Category Tabs */}
      <section
        aria-label="Route categories"
        className="chip-row section-block"
        style={{ paddingBottom: 14, borderBottom: '1px solid var(--color-border)' }}
      >
        <button
          type="button"
          className={`filter-chip ${categoryFilter === 'All' ? 'active' : ''}`}
          onClick={() => setCategoryFilter('All')}
        >
          All Routes
        </button>
        {ROUTE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`filter-chip ${categoryFilter === cat ? 'active' : ''}`}
            onClick={() => setCategoryFilter(cat)}
          >
            {cat}
          </button>
        ))}
        <button
          type="button"
          className={`filter-chip ${accessibleOnly ? 'active' : ''}`}
          onClick={() => setAccessibleOnly((v) => !v)}
        >
          <Accessibility size={14} aria-hidden="true" />
          Accessible Only
        </button>
      </section>

      {filteredRoutes.length === 0 ? (
        <EmptyState
          title="No matching demo bus routes"
          description="Try searching another stop name (like N.R. Circle or MCE) or reset the category filters."
          actionLabel="Reset Directory Filters"
          onAction={() => {
            setSearch('');
            setCategoryFilter('All');
            setAccessibleOnly(false);
          }}
        />
      ) : (
        /* Desktop 7/5 Split: Route Cards + Sticky Vertical Stop Timeline */
        <section className="desktop-split-7-5">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {filteredRoutes.map((route) => {
              const isSelected = selectedRoute?.id === route.id;
              const pill = badgeStyleForRoute(route);
              const stopSummary = route.stops
                .map((st) => stopMap[st.stopId]?.name)
                .filter(Boolean)
                .join(', ');

              return (
                <article
                  key={route.id}
                  className={`card ${isSelected ? 'card-selected' : ''}`}
                  style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                      gap: 14,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                      <span
                        className="route-code-pill"
                        style={{ background: pill.bg, color: pill.color }}
                      >
                        {route.number}
                      </span>
                      <div>
                        <h2 style={{ margin: '0 0 3px', fontSize: '1.05rem', fontWeight: 600, color: '#191c1e' }}>
                          {route.name}
                        </h2>
                        <p style={{ margin: 0, fontSize: '0.78rem', color: '#44474e' }}>
                          Major stops: {stopSummary}
                        </p>
                      </div>
                    </div>

                    <span
                      className="font-mono"
                      style={{ color: '#006c53', fontSize: '0.88rem', whiteSpace: 'nowrap' }}
                    >
                      {route.fareRange.replace(' (Demo)', '')}
                    </span>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      paddingTop: 10,
                      borderTop: '1px solid var(--color-border-subtle)',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span className="tabular-nums" style={{ fontSize: '0.78rem', color: '#44474e' }}>
                        {route.category} • {route.frequency}
                      </span>
                      {route.accessible && (
                        <span className="badge badge-green">
                          <Accessibility size={12} aria-hidden="true" />
                          Accessible
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedRouteId(route.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        cursor: 'pointer',
                        color: '#0f294a',
                        fontWeight: 600,
                        fontSize: '0.82rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                      }}
                    >
                      {isSelected ? (
                        <>
                          Showing timeline <ArrowRight size={14} aria-hidden="true" />
                        </>
                      ) : (
                        'View Timeline'
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sticky Route Detail Vertical Stop Timeline + Map Preview */}
          {selectedRoute && (
            <aside className="card sticky-aside" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  paddingBottom: 12,
                  borderBottom: '1px solid var(--color-border-subtle)',
                }}
              >
                <div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 600, color: '#006c53', letterSpacing: '0.03em' }}>
                    ROUTE DETAIL • {selectedRoute.number}
                  </span>
                  <h2 style={{ margin: '2px 0 0', fontSize: '1.12rem', color: '#191c1e' }}>
                    Vertical Stop Timeline
                  </h2>
                </div>
                <span className="badge badge-green tabular-nums">{selectedRoute.durationMins} min</span>
              </div>

              <ol className="timeline">
                {selectedRoute.stops.map((entry, idx) => {
                  const stop = stopMap[entry.stopId];
                  if (!stop) return null;
                  const isFirst = idx === 0;
                  const isLast = idx === selectedRoute.stops.length - 1;
                  const itemCls = isFirst ? 'start' : isLast ? 'end' : '';

                  return (
                    <li key={`${entry.stopId}-${idx}`} className={`timeline-item ${itemCls}`}>
                      <span className="timeline-dot" aria-hidden="true" />
                      <div style={{ fontWeight: 600, fontSize: '0.94rem', color: '#191c1e' }}>
                        {stop.name}
                      </div>
                      {lang === 'kn' && (
                        <div style={{ fontSize: '0.8rem', color: '#0f294a' }}>{stop.nameKn}</div>
                      )}
                      <div className="tabular-nums" style={{ fontSize: '0.78rem', color: '#44474e' }}>
                        {entry.mins} min • {entry.note}
                      </div>
                    </li>
                  );
                })}
              </ol>

              <MapPlaceholder
                stops={selectedRoutePath}
                routePath={selectedRoutePath}
                selectedStopId={selectedRoutePath[0]?.id}
                title={`Route ${selectedRoute.number} Corridor Preview`}
                height={180}
              />

              <button
                type="button"
                className="btn btn-navy"
                onClick={() => navigate('route-detail', { routeId: selectedRoute.id })}
              >
                Open Full Route Page
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </aside>
          )}
        </section>
      )}
    </div>
  );
}
