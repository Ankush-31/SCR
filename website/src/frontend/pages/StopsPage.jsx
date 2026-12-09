import React, { useMemo, useState } from 'react';
import {
  Accessibility,
  Armchair,
  Compass,
  Lightbulb,
  MapPin,
  Navigation,
  Umbrella,
} from 'lucide-react';
import { useTransit } from '../../backend/state/TransitContext';
import { haversineKm } from '../../backend/services/journeyPlanner';
import { DemoNotice } from '../components/DemoBadge';
import { MapPlaceholder } from '../components/MapPlaceholder';
import { ErrorState, LoadingCards } from '../components/StateBlocks';
import { assetUrl } from '../../backend/services/assets';

const AREAS = [
  'B.M. Road & City Centre',
  'Salagame Road & MCE',
  'N.R. Circle & Railway Station',
  'Vidyanagar & Dairy Circle',
  'KSRTC New Bus Stand & Bypass',
];

export function StopsPage() {
  const { stops, lang, navigate } = useTransit();
  const [selectedArea, setSelectedArea] = useState('All Areas');
  const [accessibleOnly, setAccessibleOnly] = useState(false);
  const [viewMode, setViewMode] = useState('split'); // 'split' | 'map'
  const [selectedStopId, setSelectedStopId] = useState(stops[0]?.id || null);

  const [locStatus, setLocStatus] = useState('prompt'); // 'prompt' | 'loading' | 'granted' | 'denied'
  const [userCoords, setUserCoords] = useState(null);

  const requestLocation = () => {
    setLocStatus('loading');
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setLocStatus('granted');
          if (selectedArea === 'none') setSelectedArea('All Areas');
        },
        () => {
          setLocStatus('denied');
        },
        { timeout: 4000 }
      );
    } else {
      setTimeout(() => setLocStatus('denied'), 350);
    }
  };

  const useDemoHassanLocation = () => {
    setUserCoords({ lat: 13.0068, lng: 76.1021 });
    setLocStatus('granted');
    setSelectedArea('All Areas');
  };

  const stopsWithDistance = useMemo(() => {
    if (selectedArea === 'none') return [];
    return stops
      .map((stop) => {
        let distKm = 0.8;
        if (userCoords) {
          const raw = haversineKm(userCoords.lat, userCoords.lng, stop.lat, stop.lng);
          distKm = raw > 40 ? stop.distanceKmByArea['B.M. Road & City Centre'] : raw;
        } else if (selectedArea !== 'All Areas') {
          distKm = stop.distanceKmByArea[selectedArea] ?? 1.2;
        } else {
          distKm = stop.distanceKmByArea['N.R. Circle & Railway Station'] ?? 1.0;
        }
        const safeKm = Number(distKm.toFixed(2));
        const walkMins = Math.max(2, Math.round(safeKm * 12));
        return { ...stop, computedKm: safeKm, walkMins };
      })
      .filter((s) => {
        if (selectedArea !== 'All Areas' && s.area !== selectedArea) return false;
        if (accessibleOnly && !s.accessible) return false;
        return true;
      })
      .sort((a, b) => a.computedKm - b.computedKm);
  }, [stops, userCoords, selectedArea, accessibleOnly]);

  const formatDist = (km) => (km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`);

  return (
    <div className="main-content container">
      {/* Top Controls Bar (Matches Desktop Reference) */}
      <section
        className="card section-block"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <h1 className="section-title" style={{ fontSize: '1.5rem' }}>
              Nearby Bus Stops
            </h1>
            <span className="badge badge-saffron">Demo data</span>
          </div>
          <p className="section-desc">
            Find boarding points, shelter amenities, and accessible stops in Hassan.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
          <select
            aria-label="Select Hassan area"
            className="select-control"
            style={{ width: 'auto', minWidth: 220 }}
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
          >
            <option value="All Areas">All Hassan Areas</option>
            {AREAS.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
            <option value="none">No location selected (Preview Empty State)</option>
          </select>

          <button
            type="button"
            className="btn btn-primary"
            onClick={requestLocation}
          >
            <Navigation size={16} aria-hidden="true" />
            Use My Location
          </button>

          <button
            type="button"
            className={`filter-chip ${accessibleOnly ? 'active' : ''}`}
            onClick={() => setAccessibleOnly((v) => !v)}
          >
            <Accessibility size={14} aria-hidden="true" />
            Accessible
          </button>

          <div className="lang-toggle" role="group" aria-label="Map or list view toggle">
            <button
              type="button"
              className={`lang-btn ${viewMode === 'split' ? 'active' : ''}`}
              onClick={() => setViewMode('split')}
            >
              List + Map
            </button>
            <button
              type="button"
              className={`lang-btn ${viewMode === 'map' ? 'active' : ''}`}
              onClick={() => setViewMode('map')}
            >
              Map Only
            </button>
          </div>
        </div>
      </section>

      {/* Location feedback banner */}
      {locStatus === 'loading' && (
        <div className="section-block">
          <LoadingCards count={1} />
        </div>
      )}
      {locStatus === 'denied' && (
        <div className="section-block">
          <ErrorState
            title="Location access unavailable or denied"
            description="Select an area manually from the dropdown above, or try using our demo N.R. Circle center point."
            onRetry={useDemoHassanLocation}
          />
        </div>
      )}
      {locStatus === 'granted' && (
        <div className="section-block">
          <DemoNotice variant="success">
            <strong>Location active (Demo distance estimate):</strong> Stops are sorted by walking distance.
          </DemoNotice>
        </div>
      )}

      {/* Empty State or Desktop 7/5 Split */}
      {stopsWithDistance.length === 0 ? (
        <section className="empty-state">
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: '50%',
              background: '#d5e3ff',
              color: '#001b3b',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <Compass size={28} aria-hidden="true" />
          </div>
          <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#191c1e' }}>
            Choose a Hassan locality to see nearby stops
          </h2>
          <p style={{ margin: 0, maxWidth: 440, color: '#44474e', fontSize: '0.9rem' }}>
            Select an area like Vidyanagar or B.M. Road above, or tap Use My Location to find the
            closest bus stops and auto stands.
          </p>
          <button type="button" className="btn btn-primary" onClick={useDemoHassanLocation}>
            <Navigation size={16} aria-hidden="true" />
            Use Demo Location (N.R. Circle)
          </button>
        </section>
      ) : viewMode === 'map' ? (
        <section className="card">
          <h2 style={{ margin: '0 0 12px', fontSize: '1.1rem', color: '#191c1e' }}>
            Nearby Stop Map
          </h2>
          <MapPlaceholder
            stops={stopsWithDistance}
            selectedStopId={selectedStopId || stopsWithDistance[0]?.id}
            onSelectStop={(stop) => setSelectedStopId(stop.id)}
            title="Hassan Bus Stops Map (OSM / Leaflet Placeholder)"
            height={460}
          />
        </section>
      ) : (
        <section className="desktop-split-7-5">
          {/* Stop Cards (7 cols) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {stopsWithDistance.map((stop) => {
              const isSelected = selectedStopId === stop.id;
              return (
                <article
                  key={stop.id}
                  className={`card ${isSelected ? 'card-selected' : ''}`}
                  style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                      <div className="stop-thumb-pic">
                        <picture>
                          <source
                            srcSet={stop.imageUrl || assetUrl('/images/hassan-city-transit.jpg')}
                            type="image/jpeg"
                          />
                          <img
                            src={stop.imageUrl || assetUrl('/images/hassan-city-transit.jpg')}
                            alt={stop.name}
                            loading="lazy"
                          />
                        </picture>
                      </div>
                      <div>
                        <button
                          type="button"
                          onClick={() => setSelectedStopId(stop.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            padding: 0,
                            textAlign: 'left',
                            cursor: 'pointer',
                            fontWeight: 600,
                            fontSize: '1.06rem',
                            color: '#191c1e',
                          }}
                        >
                          {stop.name}
                        </button>
                        {lang === 'kn' && (
                          <div style={{ fontSize: '0.82rem', color: '#0f294a' }}>{stop.nameKn}</div>
                        )}
                        <p className="tabular-nums" style={{ margin: '2px 0 0', fontSize: '0.78rem', color: '#44474e' }}>
                          {formatDist(stop.computedKm)} walk • ~{stop.walkMins} min • {stop.area}
                        </p>
                      </div>
                    </div>

                    {stop.accessible ? (
                      <span className="badge badge-green" role="status">
                        <Accessibility size={13} aria-hidden="true" />
                        Wheelchair Friendly
                      </span>
                    ) : (
                      <span className="badge badge-neutral">Standard Curb</span>
                    )}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.84rem', color: '#44474e' }}>Available routes:</span>
                    {stop.servedRoutes.map((rId) => (
                      <button
                        key={rId}
                        type="button"
                        className="btn btn-sm btn-outline"
                        style={{ minHeight: 28, padding: '2px 9px', fontSize: '0.76rem' }}
                        onClick={() => navigate('route-detail', { routeId: rId })}
                      >
                        {rId}
                      </button>
                    ))}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 14,
                      paddingTop: 10,
                      borderTop: '1px solid var(--color-border-subtle)',
                      fontSize: '0.78rem',
                      color: '#44474e',
                    }}
                  >
                    {stop.shelter && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <Umbrella size={14} aria-hidden="true" /> Covered Shelter
                      </span>
                    )}
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Armchair size={14} aria-hidden="true" /> Seating
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Lightbulb size={14} aria-hidden="true" /> {stop.landmark}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Nearby Stop Map (5 cols sticky) */}
          <aside className="card sticky-aside" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0, fontSize: '1.1rem', color: '#191c1e' }}>
                Nearby Stop Map
              </h2>
              <span className="badge badge-navy">
                <MapPin size={12} aria-hidden="true" />
                {stopsWithDistance.length} stops
              </span>
            </div>

            <MapPlaceholder
              stops={stopsWithDistance}
              selectedStopId={selectedStopId || stopsWithDistance[0]?.id}
              onSelectStop={(stop) => setSelectedStopId(stop.id)}
              title="Hassan Stop Locator (OSM Placeholder)"
              height={320}
            />
          </aside>
        </section>
      )}
    </div>
  );
}
