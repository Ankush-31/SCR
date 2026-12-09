import React, { useState } from 'react';
import {
  Accessibility,
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  Bus,
  Calculator,
  Compass,
  HelpCircle,
  MapPin,
  Navigation,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useTransit } from '../../backend/state/TransitContext';
import { POPULAR_TRIPS, TOURIST_DESTINATIONS } from '../../backend/data/hassanData';
import { DemoBadge, DemoNotice } from '../components/DemoBadge';
import { MapPlaceholder } from '../components/MapPlaceholder';
import { assetUrl } from '../../backend/services/assets';

export function HomePage() {
  const { t, lang, stops, journeyQuery, setJourneyQuery, navigate } = useTransit();
  const [fromId, setFromId] = useState(journeyQuery.fromId);
  const [toId, setToId] = useState(journeyQuery.toId);
  const [preferredMode, setPreferredMode] = useState(journeyQuery.preferredMode || 'All');
  const [formError, setFormError] = useState('');
  const [selectedMapStopId, setSelectedMapStopId] = useState('new-ksrtc');

  const handleSwap = () => {
    setFromId(toId);
    setToId(fromId);
    setFormError('');
  };

  const handlePlanSubmit = (e) => {
    e.preventDefault();
    if (!fromId || !toId) {
      setFormError('Please select both a starting location and destination.');
      return;
    }
    if (fromId === toId) {
      setFormError('Starting location and destination cannot be the same.');
      return;
    }
    setFormError('');
    setJourneyQuery({ fromId, toId, preferredMode });
    navigate('results');
  };

  const handleQuickTrip = (trip) => {
    setJourneyQuery({ fromId: trip.from, toId: trip.to, preferredMode: 'All' });
    navigate('results');
  };

  const tripThumbMap = {
    'new-ksrtc': assetUrl('/images/ksrtc-bus-stand.jpg'),
    'railway-station': assetUrl('/images/railway-station.jpg'),
    'old-bus-stand': assetUrl('/images/hassan-city-transit.jpg'),
  };

  const featuredPlaces = TOURIST_DESTINATIONS.slice(0, 3);

  const quickServices = [
    {
      id: 'routes',
      title: 'Local Bus Routes',
      desc: 'City, College, Railway, Hospital & Tourist routes',
      icon: Bus,
      bg: '#D5E3FF',
      color: '#0F294A',
    },
    {
      id: 'stops',
      title: 'Nearby Stops',
      desc: 'Map/list, area picker & accessibility details',
      icon: MapPin,
      bg: '#D1FAE5',
      color: '#006C53',
    },
    {
      id: 'fares',
      title: 'Auto & Taxi Fares',
      desc: 'Sample fare calculator & slab reference',
      icon: Calculator,
      bg: '#FEF3C7',
      color: '#78350F',
    },
    {
      id: 'tourist',
      title: 'Tourist Travel',
      desc: 'Belur, Halebidu, Shravanabelagola & Gorur',
      icon: Compass,
      bg: '#D5E3FF',
      color: '#001B3B',
    },
    {
      id: 'alerts',
      title: 'Service Alerts',
      desc: 'Diversions, weather & special event notices',
      icon: AlertTriangle,
      bg: '#FFDAD6',
      color: '#BA1A1A',
    },
    {
      id: 'help',
      title: 'Help & Safety',
      desc: 'Emergency numbers, FAQs & issue reporting',
      icon: HelpCircle,
      bg: '#D1FAE5',
      color: '#00382A',
    },
  ];

  return (
    <div>
      {/* Hero & Large Journey Planner */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-top-split">
            <div>
              <div className="hero-badge-row">
                <span className="hero-chip">Hassan, Karnataka</span>
                <span className="hero-chip">Demo / Sample Data Only</span>
              </div>
              <h1 className="hero-title">{t.home.heroTitle}</h1>
              <p className="hero-subtitle" style={{ marginBottom: 0 }}>
                {t.home.heroSubtitle}
              </p>
            </div>

            <div className="hero-photo-card">
              <picture>
                <source srcSet={assetUrl('/images/hassan-city-transit.jpg')} type="image/jpeg" />
                <img
                  src={assetUrl('/images/hassan-city-transit.jpg')}
                  alt="City bus and auto-rickshaw along a tree-lined civic avenue in Hassan, Karnataka"
                />
              </picture>
              <div className="hero-photo-caption">
                Local Buses, Auto-Rickshaws &amp; City Stops • Hassan, Karnataka
              </div>
            </div>
          </div>

          <form className="planner-card" onSubmit={handlePlanSubmit} noValidate>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
              <strong style={{ color: '#0f294a', fontSize: '1.05rem', fontFamily: 'var(--font-headline)' }}>
                Journey Planner
              </strong>
              <DemoBadge label="Sample Local Estimates • No Live GPS" />
            </div>

            <div className="planner-grid">
              <div className="field-group">
                <label className="field-label" htmlFor="home-from">
                  <span>{t.home.fromLabel}</span>
                  <button
                    type="button"
                    className="footer-link-btn"
                    style={{ color: '#006c53', fontSize: '0.78rem', fontWeight: 700, padding: 0 }}
                    onClick={() => {
                      setFromId('nr-circle');
                      setFormError('');
                    }}
                  >
                    Use N.R. Circle (Demo)
                  </button>
                </label>
                <select
                  id="home-from"
                  className="select-control"
                  value={fromId}
                  onChange={(e) => {
                    setFromId(e.target.value);
                    setFormError('');
                  }}
                >
                  {stops.map((stop) => (
                    <option key={stop.id} value={stop.id}>
                      {lang === 'kn' ? `${stop.nameKn} (${stop.name})` : stop.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                className="swap-btn"
                onClick={handleSwap}
                aria-label={t.home.swapAria}
                title={t.home.swapAria}
              >
                <ArrowLeftRight size={18} />
              </button>

              <div className="field-group">
                <label className="field-label" htmlFor="home-to">
                  <span>{t.home.toLabel}</span>
                </label>
                <select
                  id="home-to"
                  className="select-control"
                  value={toId}
                  onChange={(e) => {
                    setToId(e.target.value);
                    setFormError('');
                  }}
                >
                  {stops.map((stop) => (
                    <option key={stop.id} value={stop.id}>
                      {lang === 'kn' ? `${stop.nameKn} (${stop.name})` : stop.name}
                    </option>
                  ))}
                </select>
              </div>

              <button type="submit" className="btn btn-primary btn-lg">
                <Search size={19} aria-hidden="true" />
                {t.home.planBtn}
              </button>
            </div>

            <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#44474e', marginRight: 4 }}>
                Preference:
              </span>
              {['All', 'Bus', 'Auto', 'Taxi', 'Accessible'].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  className={`filter-chip ${preferredMode === mode ? 'active' : ''}`}
                  onClick={() => setPreferredMode(mode)}
                >
                  {mode === 'Accessible' && <Accessibility size={14} aria-hidden="true" />}
                  {mode}
                </button>
              ))}
            </div>

            {formError && (
              <div className="notice-box notice-error" style={{ marginTop: 12 }} role="alert">
                {formError}
              </div>
            )}
          </form>
        </div>
      </section>

      <div className="main-content container">
        {/* Popular Trips with Place Pictures */}
        <section className="section-block">
          <div className="section-header">
            <div>
              <h2 className="section-title">{t.home.popularTrips}</h2>
              <p className="section-desc">
                One-tap sample corridors for commuters, students, and hospital visitors.
              </p>
            </div>
          </div>
          <div className="grid-3">
            {POPULAR_TRIPS.map((trip) => {
              const thumb = tripThumbMap[trip.from] || assetUrl('/images/hassan-city-transit.jpg');
              return (
                <button
                  key={trip.label}
                  type="button"
                  className="popular-trip-card"
                  onClick={() => handleQuickTrip(trip)}
                >
                  <div className="popular-trip-thumb">
                    <picture>
                      <source srcSet={thumb} type="image/jpeg" />
                      <img src={thumb} alt={trip.label} loading="lazy" />
                    </picture>
                  </div>
                  <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 4 }}>
                    <strong style={{ fontSize: '0.92rem', color: '#191c1e' }}>{trip.label}</strong>
                    <span style={{ fontSize: '0.78rem', color: '#006c53', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Navigation size={13} aria-hidden="true" /> Compare Bus, Auto &amp; Taxi
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Quick Access Grid */}
        <section className="section-block">
          <div className="section-header">
            <div>
              <h2 className="section-title">{t.home.quickAccess}</h2>
              <p className="section-desc">
                Simple, user-friendly tools for local buses, autos, taxis, and nearby heritage travel.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => navigate('admin')}
            >
              <ShieldCheck size={15} aria-hidden="true" />
              Open Admin UI Mockup
            </button>
          </div>

          <div className="quick-grid">
            {quickServices.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className="quick-tile"
                  onClick={() => navigate(item.id)}
                >
                  <div className="tile-icon" style={{ background: item.bg, color: item.color }}>
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <strong style={{ fontSize: '1rem', color: '#191c1e' }}>{item.title}</strong>
                  <span style={{ fontSize: '0.84rem', color: '#44474e', lineHeight: 1.4 }}>
                    {item.desc}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Explore Nearby Heritage Places from Hassan */}
        <section className="section-block">
          <div className="section-header">
            <div>
              <h2 className="section-title">Nearby Places &amp; Heritage Trips</h2>
              <p className="section-desc">
                Explore Belur, Halebidu, and Shravanabelagola by bus or taxi from Hassan.
              </p>
            </div>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => navigate('tourist')}>
              See All 6 Places <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>

          <div className="grid-3">
            {featuredPlaces.map((dest) => (
              <article
                key={dest.id}
                className="card"
                style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                <div>
                  <div className="tourist-media" style={{ height: 165 }}>
                    <picture>
                      <source srcSet={dest.imageUrl} type="image/jpeg" />
                      <img src={dest.imageUrl} alt={dest.name} loading="lazy" />
                    </picture>
                    <span className="tourist-media-tag badge-navy-solid">{dest.distanceShort}</span>
                  </div>
                  <div style={{ padding: 16 }}>
                    <h3 style={{ margin: '0 0 4px', fontSize: '1.04rem', color: '#191c1e' }}>
                      {dest.name}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: '#44474e' }}>
                      {dest.duration} • {dest.modesShort}
                    </p>
                  </div>
                </div>
                <div style={{ padding: '0 16px 16px' }}>
                  <button
                    type="button"
                    className="btn btn-sm btn-navy"
                    style={{ width: '100%' }}
                    onClick={() => navigate('tourist')}
                  >
                    View Travel Guide
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Interactive Hassan Transit Map Preview */}
        <section className="section-block">
          <div className="section-header">
            <div>
              <h2 className="section-title">Hassan Transit Hubs Overview</h2>
              <p className="section-desc">
                Tap any pin to preview stop landmarks and schematic coordinates.
              </p>
            </div>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => navigate('stops')}>
              Open Nearby Stops
            </button>
          </div>

          <MapPlaceholder
            stops={stops}
            selectedStopId={selectedMapStopId}
            onSelectStop={(stop) => setSelectedMapStopId(stop.id)}
            title="Hassan Major Stops & Corridors (OSM / Leaflet Placeholder)"
          />
        </section>

        <DemoNotice>
          <strong>About Demo Data:</strong> Hassan Transit Guide is a clickable civic prototype.
          Schedules, bus bay numbers, auto/taxi fare slabs, and service alerts are illustrative sample
          data. No real-time GPS or official KSRTC/RTO feeds are connected.
        </DemoNotice>
      </div>
    </div>
  );
}
