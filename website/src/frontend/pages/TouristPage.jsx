import React, { useState } from 'react';
import {
  BadgeCheck,
  Clock,
  Compass,
  Droplets,
  Footprints,
  Lightbulb,
  Route as RouteIcon,
  Sprout,
  Sun,
  Wallet,
} from 'lucide-react';
import { TOURIST_DESTINATIONS } from '../../backend/data/hassanData';
import { useTransit } from '../../backend/state/TransitContext';

function TouristCardMedia({ dest }) {
  const [imgFailed, setImgFailed] = useState(false);

  const tagClass =
    dest.tagVariant === 'green'
      ? 'badge-green-solid'
      : dest.tagVariant === 'saffron'
      ? 'badge-saffron'
      : 'badge-navy-solid';

  return (
    <div className="tourist-media">
      {dest.imageUrl && !imgFailed ? (
        <picture>
          <source srcSet={dest.imageUrl} type="image/jpeg" />
          <img
            src={dest.imageUrl}
            alt={`${dest.name}, Hassan district, Karnataka`}
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        </picture>
      ) : (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'grid',
            placeItems: 'center',
            color: '#d5e3ff',
            textAlign: 'center',
            padding: 16,
          }}
        >
          <div>
            <Compass size={32} style={{ marginBottom: 6 }} aria-hidden="true" />
            <div style={{ fontSize: '0.84rem', fontWeight: 600 }}>{dest.name}</div>
          </div>
        </div>
      )}
      <span className={`tourist-media-tag ${tagClass}`}>{dest.tag || 'Heritage'}</span>
    </div>
  );
}

export function TouristPage() {
  const { lang, navigate, setJourneyQuery } = useTransit();
  const [expandedTipsId, setExpandedTipsId] = useState(null);

  const planTrip = (dest) => {
    if (dest.id === 'belur' || dest.id === 'halebidu') {
      navigate('route-detail', { routeId: '501' });
    } else {
      setJourneyQuery({ fromId: 'railway-station', toId: 'new-ksrtc', preferredMode: 'All' });
      navigate('results');
    }
  };

  const etiquetteTips = [
    {
      icon: Footprints,
      color: '#0f294a',
      title: 'Temple Footwear',
      text: 'Leave shoes at designated counters at Belur, Halebidu, and Shravanabelagola.',
    },
    {
      icon: Wallet,
      color: '#006c53',
      title: 'Carry Small Change',
      text: 'Keep ₹10–₹50 notes or UPI ready for KSRTC conductors and local auto stands.',
    },
    {
      icon: Droplets,
      color: '#d97706',
      title: 'Hydration & Sun',
      text: 'Carry water and a hat for open temple courtyards and hill climbs.',
    },
    {
      icon: Clock,
      color: '#0f294a',
      title: 'Return Buses',
      text: 'Last direct return buses from heritage towns typically depart around 07:00 PM.',
    },
  ];

  return (
    <div>
      {/* Editorial Local-Insider Hero (Matches Desktop Reference) */}
      <section className="hero-section">
        <div className="container">
          <div style={{ maxWidth: 700 }}>
            <span className="badge badge-saffron" style={{ marginBottom: 12 }}>
              <Compass size={14} color="#d97706" aria-hidden="true" />
              Day Trips from Hassan • Demo data
            </span>
            <h1 className="hero-title">
              Explore Hoysala Heritage &amp; Local Gems Like a Local
            </h1>
            <p className="hero-subtitle" style={{ marginBottom: 0 }}>
              Direct KSRTC buses, morning departure tips, and realistic travel times to Belur,
              Halebidu, Shravanabelagola, and nearby sights.
            </p>
          </div>

          {/* Local Trust Pillars */}
          <div className="trust-pillars-grid">
            <div className="trust-pillar-card">
              <BadgeCheck size={24} color="#d97706" style={{ flexShrink: 0 }} aria-hidden="true" />
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.96rem' }}>Local-Checked Routes</div>
                <div style={{ fontSize: '0.78rem', color: '#d5e3ff' }}>
                  Direct bays at Hassan New Bus Stand
                </div>
              </div>
            </div>
            <div className="trust-pillar-card">
              <Sprout size={24} color="#d1fae5" style={{ flexShrink: 0 }} aria-hidden="true" />
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.96rem' }}>Travel Sustainably</div>
                <div style={{ fontSize: '0.78rem', color: '#d5e3ff' }}>
                  Frequent public buses every 20–30 min
                </div>
              </div>
            </div>
            <div className="trust-pillar-card">
              <Sun size={24} color="#d97706" style={{ flexShrink: 0 }} aria-hidden="true" />
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.96rem' }}>Best Morning Windows</div>
                <div style={{ fontSize: '0.78rem', color: '#d5e3ff' }}>
                  Beat midday heat &amp; weekend crowds
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="main-content container">
        {/* Top Day Trips from Hassan */}
        <section className="section-block">
          <div className="section-header">
            <div>
              <h2 className="section-title">Top Day Trips from Hassan</h2>
              <p className="section-desc">
                All times and fares are indicative sample data (Demo data)
              </p>
            </div>
          </div>

          <div className="grid-3">
            {TOURIST_DESTINATIONS.map((dest) => {
              const showTips = expandedTipsId === dest.id;
              return (
                <article
                  key={dest.id}
                  className="card"
                  style={{
                    padding: 0,
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <TouristCardMedia dest={dest} />

                    <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                        <div>
                          <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#191c1e' }}>
                            {dest.name}
                          </h3>
                          {lang === 'kn' && (
                            <div style={{ fontSize: '0.82rem', color: '#0f294a', marginTop: 2 }}>
                              {dest.nameKn}
                            </div>
                          )}
                        </div>
                        <span className="font-mono" style={{ color: '#006c53', fontSize: '0.88rem', whiteSpace: 'nowrap' }}>
                          {dest.distanceShort}
                        </span>
                      </div>

                      <p style={{ margin: 0, fontSize: '0.85rem', color: '#44474e' }}>
                        {dest.summary}
                      </p>

                      <div
                        style={{
                          paddingTop: 10,
                          borderTop: '1px solid var(--color-border-subtle)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 6,
                          fontSize: '0.78rem',
                          color: '#44474e',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span>Travel time</span>
                          <strong className="font-mono" style={{ color: '#191c1e' }}>
                            {dest.duration}
                          </strong>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span>Modes</span>
                          <strong style={{ color: '#191c1e' }}>{dest.modesShort}</strong>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span>Best departure</span>
                          <strong className="font-mono" style={{ color: '#191c1e' }}>
                            {dest.bestTimeShort}
                          </strong>
                        </div>
                      </div>

                      {showTips && (
                        <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.8rem', color: '#44474e' }}>
                          {dest.tips.map((tip) => (
                            <li key={tip} style={{ marginBottom: 4 }}>{tip}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  <footer style={{ padding: '0 20px 20px', display: 'grid', gap: 8 }}>
                    <button
                      type="button"
                      className="btn btn-navy"
                      style={{ width: '100%' }}
                      onClick={() => planTrip(dest)}
                    >
                      <RouteIcon size={17} aria-hidden="true" />
                      Plan This Trip
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline"
                      style={{ width: '100%' }}
                      onClick={() => setExpandedTipsId(showTips ? null : dest.id)}
                    >
                      {showTips ? 'Hide Local Tips' : 'Read Local Tips'}
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        </section>

        {/* Local Etiquette & Travel Safety Tips */}
        <section className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
            <Lightbulb size={22} color="#d97706" aria-hidden="true" />
            <h2 className="section-title" style={{ fontSize: '1.25rem' }}>
              Local Etiquette &amp; Travel Safety Tips
            </h2>
          </div>

          <div className="grid-4">
            {etiquetteTips.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  style={{
                    background: '#f2f4f7',
                    borderRadius: 10,
                    padding: 16,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <Icon size={20} color={item.color} aria-hidden="true" />
                  <h3 style={{ margin: 0, fontSize: '0.96rem', color: '#191c1e' }}>{item.title}</h3>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: '#44474e' }}>{item.text}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
