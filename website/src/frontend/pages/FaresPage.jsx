import React, { useState } from 'react';
import { Calculator, Car, Info, Moon, Sun } from 'lucide-react';
import { useTransit } from '../../backend/state/TransitContext';
import { calculateEstimatedFare } from '../../backend/services/journeyPlanner';
import { DemoBadge, DemoNotice } from '../components/DemoBadge';
import { assetUrl } from '../../backend/services/assets';

const PRESET_DISTANCES = [
  { label: 'Railway Station ↔ N.R. Circle (~1.5 km)', km: 1.5 },
  { label: 'New KSRTC Stand ↔ Old Bus Stand (~2.4 km)', km: 2.4 },
  { label: 'New KSRTC Stand ↔ MCE College (~3.8 km)', km: 3.8 },
  { label: 'Old Bus Stand ↔ Dairy Circle / GEC (~4.5 km)', km: 4.5 },
];

export function FaresPage() {
  const { fareSlabs } = useTransit();
  const [distanceKm, setDistanceKm] = useState(3.8);
  const [modeKey, setModeKey] = useState('auto-day');
  const [hasExtraLuggage, setHasExtraLuggage] = useState(false);

  const estimate = calculateEstimatedFare(distanceKm, modeKey, fareSlabs);
  const luggageAdd = hasExtraLuggage ? 15 : 0;
  const totalMin = estimate.min + luggageAdd;
  const totalMax = estimate.max + luggageAdd;

  const modes = [
    { id: 'auto-day', label: 'Auto-Rickshaw (Day)', icon: Sun },
    { id: 'auto-night', label: 'Auto-Rickshaw (Night 10 PM–5 AM)', icon: Moon },
    { id: 'taxi-hatch', label: 'Local Hatchback Taxi', icon: Car },
    { id: 'taxi-sedan', label: 'Sedan / Outstation Cab', icon: Car },
  ];

  return (
    <div className="main-content container">
      <div className="section-header">
        <div>
          <h1 className="section-title" style={{ fontSize: '1.55rem' }}>
            Auto-Rickshaw &amp; Taxi Fare Guide
          </h1>
          <p className="section-desc">
            Estimate approximate local fares across Hassan using sample distance slabs.
          </p>
        </div>
        <DemoBadge label="Sample Tariff Slabs" />
      </div>

      <div className="section-block grid-2" style={{ alignItems: 'stretch' }}>
        <DemoNotice>
          <strong>Verify Locally Before Travel:</strong> Fares shown here are sample estimates for
          guidance only—not official RTO meter charts. Always check the auto meter or agree on the
          fare with the driver before starting your ride.
        </DemoNotice>

        <div
          className="card"
          style={{
            padding: 0,
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <div style={{ width: 140, height: 96, flexShrink: 0 }}>
            <picture>
              <source srcSet={assetUrl('/images/hassan-city-transit.jpg')} type="image/jpeg" />
              <img
                src={assetUrl('/images/hassan-city-transit.jpg')}
                alt="Auto-rickshaw and city bus on a Hassan street"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </picture>
          </div>
          <div style={{ padding: '10px 14px 10px 0' }}>
            <strong style={{ fontSize: '0.92rem', color: '#191c1e', display: 'block' }}>
              Hassan Local Auto &amp; Cab Reference
            </strong>
            <span style={{ fontSize: '0.8rem', color: '#44474e' }}>
              Compare day/night auto rates with hatchback and sedan taxis for station, college, and
              outskirts trips.
            </span>
          </div>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Calculator */}
        <section className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <Calculator size={20} color="#0f3d6e" aria-hidden="true" />
            <h2 className="section-title" style={{ fontSize: '1.16rem' }}>
              Estimated Fare Calculator
            </h2>
          </div>

          <div style={{ display: 'grid', gap: 16 }}>
            <div className="field-group">
              <label className="field-label" htmlFor="fare-preset">
                Quick Hassan Distance Presets
              </label>
              <select
                id="fare-preset"
                className="select-control"
                onChange={(e) => setDistanceKm(Number(e.target.value))}
                value={
                  PRESET_DISTANCES.some((p) => p.km === distanceKm) ? String(distanceKm) : ''
                }
              >
                <option value="" disabled>
                  Select a sample Hassan corridor...
                </option>
                {PRESET_DISTANCES.map((p) => (
                  <option key={p.label} value={p.km}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="fare-distance">
                <span>Trip Distance (km)</span>
                <strong style={{ color: '#0d7a5f' }}>{distanceKm} km</strong>
              </label>
              <input
                id="fare-distance"
                type="range"
                min="0.5"
                max="30"
                step="0.5"
                value={distanceKm}
                onChange={(e) => setDistanceKm(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#0d7a5f', height: 32 }}
              />
              <input
                type="number"
                min="0.5"
                max="100"
                step="0.5"
                aria-label="Enter distance in kilometers"
                className="input-control"
                value={distanceKm}
                onChange={(e) => setDistanceKm(Math.max(0.5, Number(e.target.value) || 0.5))}
              />
            </div>

            <div className="field-group">
              <span className="field-label">Transport Mode</span>
              <div style={{ display: 'grid', gap: 8 }}>
                {modes.map((m) => {
                  const Icon = m.icon;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      className={`filter-chip ${modeKey === m.id ? 'active' : ''}`}
                      style={{ justifyContent: 'flex-start', borderRadius: 10 }}
                      onClick={() => setModeKey(m.id)}
                    >
                      <Icon size={16} aria-hidden="true" />
                      {m.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontSize: '0.92rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={hasExtraLuggage}
                onChange={(e) => setHasExtraLuggage(e.target.checked)}
                style={{ width: 20, height: 20, accentColor: '#0f3d6e' }}
              />
              Include heavy luggage / waiting buffer (+₹15 demo estimate)
            </label>
          </div>
        </section>

        {/* Result & Slabs */}
        <div style={{ display: 'grid', gap: 16 }}>
          <section
            className="card"
            style={{
              background: '#0F294A',
              color: '#fff',
              borderColor: '#0F294A',
            }}
          >
            <div style={{ fontSize: '0.8rem', color: '#D5E3FF', fontWeight: 600 }}>
              ESTIMATED SAMPLE FARE RANGE
            </div>
            <div className="font-mono" style={{ fontSize: '2.2rem', fontWeight: 700, margin: '6px 0' }}>
              ₹{totalMin} – ₹{totalMax}
            </div>
            <p style={{ margin: '0 0 12px', color: '#D5E3FF', fontSize: '0.9rem' }}>
              For <strong>{distanceKm} km</strong> • {estimate.baseLabel} • {estimate.rateLabel}
            </p>
            <div
              style={{
                background: 'rgba(255,255,255,0.1)',
                borderRadius: 8,
                padding: '10px 12px',
                fontSize: '0.82rem',
                display: 'flex',
                gap: 8,
                alignItems: 'flex-start',
              }}
            >
              <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <span>
                Actual fare may vary due to traffic, waiting time, hill/rural roads, or night rates.
                Verify with the driver before travel.
              </span>
            </div>
          </section>

          <section className="card">
            <h2 className="section-title" style={{ fontSize: '1.12rem', marginBottom: 12 }}>
              Sample Fare Slabs Reference (Demo)
            </h2>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Mode</th>
                    <th>Minimum Slab (Demo)</th>
                    <th>Per-km Est.</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Auto (Day)</strong></td>
                    <td>₹{fareSlabs.autoDayBase} (first {fareSlabs.autoDayBaseKm} km)</td>
                    <td>₹{fareSlabs.autoDayPerKm}/km</td>
                  </tr>
                  <tr>
                    <td><strong>Auto (Night)</strong></td>
                    <td>{fareSlabs.autoNightMultiplier}x day tariff</td>
                    <td>Verify locally</td>
                  </tr>
                  <tr>
                    <td><strong>Hatchback Taxi</strong></td>
                    <td>₹{fareSlabs.taxiHatchBase} (first {fareSlabs.taxiHatchBaseKm} km)</td>
                    <td>₹{fareSlabs.taxiHatchPerKm}/km</td>
                  </tr>
                  <tr>
                    <td><strong>Sedan Cab</strong></td>
                    <td>₹{fareSlabs.taxiSedanBase} (first {fareSlabs.taxiSedanBaseKm} km)</td>
                    <td>₹{fareSlabs.taxiSedanPerKm}/km</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
