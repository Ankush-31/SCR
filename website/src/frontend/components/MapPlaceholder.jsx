import React, { useMemo, useState } from 'react';
import { Layers, MapPin, Navigation } from 'lucide-react';

/**
 * OpenStreetMap / Leaflet-compatible Interactive Map Placeholder.
 * Styled to match the Hassan Transit Guide civic map aesthetic (#EFF1F4 canvas,
 * white road corridors, #0F294A user/hub pin, #006C53 route polyline & stop pins).
 */
export function MapPlaceholder({
  stops = [],
  routePath = [],
  selectedStopId = null,
  onSelectStop,
  title = 'Hassan Transit Map (OSM / Leaflet Placeholder)',
  height = 310,
}) {
  const [zoomLevel, setZoomLevel] = useState(14);

  const bounds = useMemo(
    () => ({
      minLat: 12.999,
      maxLat: 13.026,
      minLng: 76.088,
      maxLng: 76.122,
    }),
    []
  );

  const projectPoint = (lat, lng) => {
    const xPct = ((lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 84 + 8;
    const yPct = (1 - (lat - bounds.minLat) / (bounds.maxLat - bounds.minLat)) * 80 + 10;
    return { x: Number(xPct.toFixed(2)), y: Number(yPct.toFixed(2)) };
  };

  const activeStop = stops.find((s) => s.id === selectedStopId) || routePath[0] || stops[0];

  const polylinePoints = routePath
    .map((s) => {
      const p = projectPoint(s.lat, s.lng);
      return `${p.x},${p.y}`;
    })
    .join(' ');

  const scaleFactor = zoomLevel === 13 ? 0.92 : zoomLevel === 15 ? 1.12 : 1;

  return (
    <div className="map-shell" role="region" aria-label={title}>
      <div className="map-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Layers size={16} color="#0f294a" aria-hidden="true" />
          <strong style={{ fontSize: '0.86rem', color: '#191c1e' }}>{title}</strong>
        </div>
        <span className="badge badge-saffron">OSM / Leaflet Placeholder</span>
      </div>

      <div className="map-canvas" style={{ height }}>
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          style={{
            width: '100%',
            height: '100%',
            transform: `scale(${scaleFactor})`,
            transformOrigin: 'center center',
            transition: 'transform 0.2s ease',
          }}
          aria-hidden="true"
        >
          <rect width="100" height="100" fill="#EFF1F4" />

          {/* Clean white civic road corridors matching reference */}
          <path d="M 4 28 Q 48 20 96 30" fill="none" stroke="#FFFFFF" strokeWidth="3.2" />
          <path d="M 6 70 Q 45 64 95 58" fill="none" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M 45 8 L 45 82" fill="none" stroke="#FFFFFF" strokeWidth="3.4" />
          <path
            d="M 55 90 L 76 52 L 92 22"
            fill="none"
            stroke="#C4C6CF"
            strokeWidth="1"
            strokeDasharray="1.8 1.5"
          />

          <text x="10" y="23" fontSize="2.7" fill="#78350F" fontWeight="600">
            NH-75 / Bypass
          </text>
          <text x="12" y="76" fontSize="2.8" fill="#44474E" fontWeight="600">
            B.M. Road
          </text>
          <text x="48" y="16" fontSize="2.7" fill="#44474E" fontWeight="600">
            Salagame Rd
          </text>

          {routePath.length >= 2 && (
            <polyline
              points={polylinePoints}
              fill="none"
              stroke="#006C53"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </svg>

        {stops.map((stop) => {
          const pos = projectPoint(stop.lat, stop.lng);
          const isSelected = stop.id === selectedStopId;
          const isOnRoute = routePath.some((r) => r.id === stop.id);

          return (
            <button
              key={stop.id}
              type="button"
              onClick={() => onSelectStop && onSelectStop(stop)}
              title={`${stop.name} (${stop.area})`}
              aria-label={`Select stop ${stop.name}`}
              style={{
                position: 'absolute',
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: 'translate(-50%, -50%)',
                border: '2px solid #FFFFFF',
                background: isSelected ? '#D97706' : isOnRoute ? '#006C53' : '#0F294A',
                color: '#fff',
                width: isSelected ? 26 : 21,
                height: isSelected ? 26 : 21,
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
                boxShadow: '0 2px 6px rgba(15, 41, 74, 0.28)',
                zIndex: isSelected ? 4 : 2,
                padding: 0,
              }}
            >
              <MapPin size={isSelected ? 14 : 11} aria-hidden="true" />
            </button>
          );
        })}

        <div className="map-zoom-controls">
          <button
            type="button"
            className="map-zoom-btn"
            onClick={() => setZoomLevel((z) => Math.min(15, z + 1))}
            aria-label="Zoom in map"
          >
            +
          </button>
          <button
            type="button"
            className="map-zoom-btn"
            onClick={() => setZoomLevel((z) => Math.max(13, z - 1))}
            aria-label="Zoom out map"
          >
            −
          </button>
        </div>
      </div>

      {activeStop && (
        <div
          style={{
            background: '#FFFFFF',
            borderTop: '1px solid #C4C6CF',
            padding: '8px 12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.84rem', color: '#191c1e' }}>
              {activeStop.name}
            </div>
            <div className="font-mono" style={{ fontSize: '0.72rem', color: '#44474e' }}>
              {activeStop.landmark} • {activeStop.lat.toFixed(4)}°N, {activeStop.lng.toFixed(4)}°E
            </div>
          </div>
          <Navigation size={15} color="#006C53" aria-hidden="true" />
        </div>
      )}

      <div className="map-attribution">
        <span className="font-mono">Zoom {zoomLevel}x • OSM / Leaflet Compatible</span>
        <span>Hassan, Karnataka (Demo data)</span>
      </div>
    </div>
  );
}
