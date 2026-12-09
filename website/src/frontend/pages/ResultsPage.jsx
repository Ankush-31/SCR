import React, { useMemo, useState } from 'react';
import {
  Accessibility,
  ArrowLeftRight,
  Bus,
  Car,
  Clock,
  Footprints,
  IndianRupee,
  Map as MapIcon,
  Repeat,
  X,
} from 'lucide-react';
import { useTransit } from '../../backend/state/TransitContext';
import { buildJourneyOptions } from '../../backend/services/journeyPlanner';
import { DemoBadge, DemoNotice } from '../components/DemoBadge';
import { EmptyState, ErrorState, LoadingCards } from '../components/StateBlocks';
import { MapPlaceholder } from '../components/MapPlaceholder';

const FILTERS = ['Fastest', 'Lowest Fare', 'Bus', 'Auto', 'Taxi', 'Accessible'];

export function ResultsPage() {
  const { stops, routes, fareSlabs, journeyQuery, setJourneyQuery, navigate } = useTransit();

  const [activeFilter, setActiveFilter] = useState(
    FILTERS.includes(journeyQuery.preferredMode) ? journeyQuery.preferredMode : 'Fastest'
  );
  const [simState, setSimState] = useState('normal'); // 'normal' | 'loading' | 'error'
  const [mapModalOption, setMapModalOption] = useState(null);

  const fromStop = stops.find((s) => s.id === journeyQuery.fromId) || stops[0];
  const toStop = stops.find((s) => s.id === journeyQuery.toId) || stops[1];

  const rawOptions = useMemo(
    () => buildJourneyOptions({ fromStop, toStop, routes, stops, fareSlabs }),
    [fromStop, toStop, routes, stops, fareSlabs]
  );

  const filteredOptions = useMemo(() => {
    let list = [...rawOptions];
    if (activeFilter === 'Bus') list = list.filter((o) => o.mode === 'Bus');
    if (activeFilter === 'Auto') list = list.filter((o) => o.mode === 'Auto');
    if (activeFilter === 'Taxi') list = list.filter((o) => o.mode === 'Taxi');
    if (activeFilter === 'Accessible') list = list.filter((o) => o.accessible);

    if (activeFilter === 'Fastest') {
      list.sort((a, b) => a.durationMins - b.durationMins);
    } else if (activeFilter === 'Lowest Fare') {
      list.sort((a, b) => a.fareMin - b.fareMin);
    }
    return list;
  }, [rawOptions, activeFilter]);

  const handleUpdateStops = (newFrom, newTo) => {
    setSimState('loading');
    setJourneyQuery({ ...journeyQuery, fromId: newFrom, toId: newTo });
    setTimeout(() => setSimState('normal'), 320);
  };

  const modeBadge = (mode) => {
    if (mode === 'Bus') return { cls: 'badge-navy', icon: Bus };
    if (mode === 'Taxi') return { cls: 'badge-green', icon: Car };
    if (mode === 'Walk') return { cls: 'badge-neutral', icon: Footprints };
    return { cls: 'badge-saffron', icon: Car };
  };

  return (
    <div className="main-content container">
      <div className="section-header">
        <div>
          <h1 className="section-title" style={{ fontSize: '1.55rem' }}>
            Journey Results
          </h1>
          <p className="section-desc">
            Sample travel options in Hassan. Verify departure bays and fares before boarding.
          </p>
        </div>
        <DemoBadge label="Sample Estimates • Not Live GPS" />
      </div>

      {/* Trip Summary / Quick Edit */}
      <div className="card section-block">
        <div className="planner-grid">
          <div className="field-group">
            <label className="field-label" htmlFor="res-from">From</label>
            <select
              id="res-from"
              className="select-control"
              value={journeyQuery.fromId}
              onChange={(e) => handleUpdateStops(e.target.value, journeyQuery.toId)}
            >
              {stops.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="swap-btn"
            aria-label="Swap stops"
            onClick={() => handleUpdateStops(journeyQuery.toId, journeyQuery.fromId)}
          >
            <ArrowLeftRight size={18} />
          </button>

          <div className="field-group">
            <label className="field-label" htmlFor="res-to">To</label>
            <select
              id="res-to"
              className="select-control"
              value={journeyQuery.toId}
              onChange={(e) => handleUpdateStops(journeyQuery.fromId, e.target.value)}
            >
              {stops.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <span className="field-label">Preview UI State</span>
            <select
              aria-label="Preview loading or error state"
              className="select-control"
              value={simState}
              onChange={(e) => setSimState(e.target.value)}
            >
              <option value="normal">Normal Results</option>
              <option value="loading">Loading State</option>
              <option value="error">Error State</option>
            </select>
          </div>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="chip-row section-block" role="group" aria-label="Filter journey results">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`filter-chip ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter === 'Accessible' && <Accessibility size={15} aria-hidden="true" />}
            {filter}
          </button>
        ))}
      </div>

      {/* Results Area */}
      {simState === 'loading' ? (
        <LoadingCards count={3} />
      ) : simState === 'error' ? (
        <ErrorState
          title="Could not load route suggestions (Simulated Error)"
          description="This demonstrates how Hassan Transit Guide handles network or data lookup failures cleanly."
          onRetry={() => setSimState('normal')}
        />
      ) : fromStop.id === toStop.id ? (
        <EmptyState
          title="Origin and destination are the same"
          description="Choose two different stops in Hassan to compare Bus, Auto, Taxi, and Walking options."
          actionLabel="Swap or Pick MCE College"
          onAction={() => handleUpdateStops(fromStop.id, fromStop.id === 'mce-college' ? 'new-ksrtc' : 'mce-college')}
        />
      ) : filteredOptions.length === 0 ? (
        <EmptyState
          title={`No ${activeFilter} options matched`}
          description="Try clearing the current filter or switch to Fastest to view all sample travel modes."
          actionLabel="Show All Options (Fastest)"
          onAction={() => setActiveFilter('Fastest')}
        />
      ) : (
        <div style={{ display: 'grid', gap: 14 }}>
          {filteredOptions.map((opt) => {
            const { cls, icon: ModeIcon } = modeBadge(opt.mode);
            return (
              <article key={opt.id} className="card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 12,
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                      <span className={`badge ${cls}`}>
                        <ModeIcon size={13} aria-hidden="true" />
                        {opt.mode}
                      </span>
                      <span className="badge badge-neutral">{opt.routeNumber}</span>
                      {opt.accessible && (
                        <span className="badge badge-green">
                          <Accessibility size={13} aria-hidden="true" />
                          Accessible (Demo)
                        </span>
                      )}
                    </div>
                    <h2 style={{ margin: '0 0 6px', fontSize: '1.12rem', color: '#092748' }}>
                      {opt.routeName}
                    </h2>
                    <p style={{ margin: 0, fontSize: '0.92rem', color: '#334e68' }}>
                      <strong>Board:</strong> {opt.boardingStop} &rarr; <strong>Drop:</strong>{' '}
                      {opt.dropStop}
                    </p>
                  </div>

                  <div style={{ textAlign: 'right', minWidth: 130 }}>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0d7a5f' }}>
                      {opt.fareDisplay}
                    </div>
                    <div style={{ fontSize: '0.84rem', color: '#486581', fontWeight: 600 }}>
                      Est. {opt.durationMins} mins
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 14,
                    marginTop: 14,
                    paddingTop: 12,
                    borderTop: '1px solid #e2e8f0',
                    fontSize: '0.86rem',
                    color: '#486581',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Clock size={15} aria-hidden="true" /> ~{opt.durationMins} min
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <IndianRupee size={15} aria-hidden="true" /> {opt.fareDisplay} (Demo)
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Repeat size={15} aria-hidden="true" /> {opt.changesLabel}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Footprints size={15} aria-hidden="true" /> {opt.walkingMeters} m walk
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {opt.routeId && (
                      <button
                        type="button"
                        className="btn btn-sm btn-outline"
                        onClick={() => navigate('route-detail', { routeId: opt.routeId })}
                      >
                        Route Timeline
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn btn-sm btn-navy"
                      onClick={() => setMapModalOption(opt)}
                    >
                      <MapIcon size={15} aria-hidden="true" />
                      View on map
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div style={{ marginTop: 22 }}>
        <DemoNotice variant="info">
          Estimated durations, walking distances, and fares are calculated from demo road factors
          and sample slabs. Confirm route boards and fares locally before boarding.
        </DemoNotice>
      </div>

      {/* View on Map Modal */}
      {mapModalOption && (
        <div
          className="modal-backdrop"
          onClick={() => setMapModalOption(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Route map preview"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
                marginBottom: 14,
              }}
            >
              <div>
                <h2 style={{ margin: 0, fontSize: '1.15rem', color: '#092748' }}>
                  {mapModalOption.routeNumber}: {mapModalOption.boardingStop} &rarr;{' '}
                  {mapModalOption.dropStop}
                </h2>
                <span style={{ fontSize: '0.85rem', color: '#486581' }}>
                  Est. {mapModalOption.durationMins} mins • {mapModalOption.fareDisplay}
                </span>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => setMapModalOption(null)}
                aria-label="Close map modal"
              >
                <X size={16} />
              </button>
            </div>

            <MapPlaceholder
              stops={stops}
              routePath={mapModalOption.mapStops}
              selectedStopId={mapModalOption.mapStops[0]?.id}
              title={`${mapModalOption.routeNumber} Path Preview (Demo)`}
              height={300}
            />
          </div>
        </div>
      )}
    </div>
  );
}
