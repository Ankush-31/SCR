import React, { useMemo, useState } from 'react';
import { Accessibility, ArrowLeft, Bus, Clock, MapPin } from 'lucide-react';
import { useTransit } from '../../backend/state/TransitContext';
import { DemoBadge, DemoNotice } from '../components/DemoBadge';
import { MapPlaceholder } from '../components/MapPlaceholder';
import { EmptyState } from '../components/StateBlocks';

export function RouteDetailPage() {
  const { pageState, routes, stops, lang, navigate, setJourneyQuery } = useTransit();
  const [selectedStopId, setSelectedStopId] = useState(null);

  const route = routes.find((r) => r.id === pageState.routeId) || routes[0];
  const stopMap = useMemo(() => Object.fromEntries(stops.map((s) => [s.id, s])), [stops]);

  if (!route) {
    return (
      <div className="main-content container">
        <EmptyState
          title="Route not found"
          description="The requested route could not be found in the demo directory."
          actionLabel="Back to Bus Routes"
          onAction={() => navigate('routes')}
        />
      </div>
    );
  }

  const routePathStops = route.stops.map((st) => stopMap[st.stopId]).filter(Boolean);

  const handlePlanOnRoute = () => {
    const first = route.stops[0]?.stopId;
    const last = route.stops[route.stops.length - 1]?.stopId;
    if (first && last) {
      setJourneyQuery({ fromId: first, toId: last, preferredMode: 'Bus' });
      navigate('results');
    }
  };

  return (
    <div className="main-content container">
      <div style={{ marginBottom: 14 }}>
        <button
          type="button"
          className="btn btn-sm btn-outline"
          onClick={() => navigate('routes')}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Bus Routes
        </button>
      </div>

      {/* Route Header Card */}
      <div className="card section-block">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
          <span className="badge badge-navy">
            <Bus size={14} aria-hidden="true" />
            Route {route.number}
          </span>
          <span className="badge badge-neutral">{route.category}</span>
          {route.accessible && (
            <span className="badge badge-green">
              <Accessibility size={14} aria-hidden="true" />
              Accessible Boarding (Demo)
            </span>
          )}
          <DemoBadge label="Demo Timetable" />
        </div>

        <h1 className="section-title" style={{ fontSize: '1.45rem', marginBottom: 8 }}>
          {route.name}
        </h1>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, color: '#334e68', fontSize: '0.94rem', marginBottom: 14 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Clock size={16} aria-hidden="true" /> Est. End-to-End: <strong>{route.durationMins} mins</strong>
          </span>
          <span>
            Frequency: <strong>{route.frequency}</strong>
          </span>
          <span>
            Fare: <strong>{route.fareRange}</strong>
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button type="button" className="btn btn-primary" onClick={handlePlanOnRoute}>
            Compare Bus vs Auto/Taxi on This Route
          </button>
          <button type="button" className="btn btn-outline" onClick={() => navigate('stops')}>
            Check Nearby Stops
          </button>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Stop-by-stop Timeline */}
        <section className="card">
          <h2 className="section-title" style={{ marginBottom: 6 }}>
            Stop-by-Stop Timeline
          </h2>
          <p className="section-desc" style={{ marginBottom: 18 }}>
            Cumulative demo travel minutes from origin stop. Tap a stop to highlight it on the map.
          </p>

          <ol className="timeline">
            {route.stops.map((entry, idx) => {
              const stop = stopMap[entry.stopId];
              if (!stop) return null;
              const isEndpoint = idx === 0 || idx === route.stops.length - 1;

              return (
                <li
                  key={`${entry.stopId}-${idx}`}
                  className={`timeline-item ${isEndpoint ? 'major' : ''}`}
                >
                  <span className="timeline-dot" aria-hidden="true" />
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 10,
                    }}
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => setSelectedStopId(stop.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          padding: 0,
                          textAlign: 'left',
                          fontWeight: 700,
                          fontSize: '1rem',
                          color: selectedStopId === stop.id ? '#0d7a5f' : '#092748',
                          cursor: 'pointer',
                        }}
                      >
                        {idx + 1}. {stop.name}
                      </button>
                      {lang === 'kn' && (
                        <div style={{ fontSize: '0.84rem', color: '#0f3d6e' }}>{stop.nameKn}</div>
                      )}
                      <div style={{ fontSize: '0.85rem', color: '#486581' }}>
                        {entry.note} • {stop.landmark}
                      </div>
                      <div style={{ marginTop: 4, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {stop.accessible && (
                          <span className="badge badge-green" style={{ fontSize: '0.72rem' }}>
                            Step-free
                          </span>
                        )}
                        <span className="badge badge-neutral" style={{ fontSize: '0.72rem' }}>
                          <MapPin size={11} aria-hidden="true" />
                          {stop.servedRoutes.length} routes
                        </span>
                      </div>
                    </div>

                    <span className="badge badge-navy" style={{ flexShrink: 0 }}>
                      +{entry.mins} min
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Route Map */}
        <section>
          <MapPlaceholder
            stops={routePathStops}
            routePath={routePathStops}
            selectedStopId={selectedStopId || routePathStops[0]?.id}
            onSelectStop={(stop) => setSelectedStopId(stop.id)}
            title={`Route ${route.number} Map Preview (OSM Placeholder)`}
            height={360}
          />
          <div style={{ marginTop: 14 }}>
            <DemoNotice>
              {route.operatorNote}. Timings shown are approximate demo offsets without live traffic
              or GPS telemetry.
            </DemoNotice>
          </div>
        </section>
      </div>
    </div>
  );
}
