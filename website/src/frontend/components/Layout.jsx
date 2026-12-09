import React, { useState } from 'react';
import {
  AlertTriangle,
  Bus,
  Calculator,
  Compass,
  Home,
  HelpCircle,
  MapPin,
  Menu,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useTransit } from '../../backend/state/TransitContext';

export function Layout({ children }) {
  const {
    lang,
    setLang,
    t,
    alerts,
    bannerDismissed,
    setBannerDismissed,
    pageState,
    navigate,
  } = useTransit();

  const [drawerOpen, setDrawerOpen] = useState(false);

  const activeAlerts = alerts.filter((a) => a.active);
  const topAlert = activeAlerts[0];

  const primaryDesktopNav = [
    { id: 'home', label: t.nav.home },
    { id: 'routes', label: t.nav.routes },
    { id: 'stops', label: t.nav.stops },
    { id: 'fares', label: t.nav.fares },
    { id: 'tourist', label: t.nav.tourist },
    { id: 'alerts', label: t.nav.alerts },
    { id: 'help', label: t.nav.help },
  ];

  const drawerNavItems = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'routes', label: t.nav.routes, icon: Bus },
    { id: 'stops', label: t.nav.stops, icon: MapPin },
    { id: 'fares', label: t.nav.fares, icon: Calculator },
    { id: 'tourist', label: t.nav.tourist, icon: Compass },
    { id: 'alerts', label: t.nav.alerts, icon: AlertTriangle },
    { id: 'help', label: t.nav.help, icon: HelpCircle },
    { id: 'admin', label: t.nav.admin, icon: ShieldCheck },
  ];

  const handleNav = (id) => {
    navigate(id);
    setDrawerOpen(false);
  };

  return (
    <div className="app-shell">
      {/* Shared Civic Header */}
      <header className="site-header">
        <div className="container header-inner">
          <button
            type="button"
            className="brand-btn"
            onClick={() => handleNav('home')}
            aria-label={`${t.brandName} — Go to Home`}
          >
            <div className="brand-logo" aria-hidden="true">
              <Bus size={22} />
            </div>
            <div>
              <div className="brand-title">{t.brandName}</div>
              <div className="brand-sub">Civic Mobility • Karnataka</div>
            </div>
          </button>

          <nav className="desktop-nav" aria-label="Main navigation">
            {primaryDesktopNav.map((item) => {
              const isActive =
                pageState.page === item.id ||
                (pageState.page === 'route-detail' && item.id === 'routes') ||
                (pageState.page === 'results' && item.id === 'home');
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-link-btn ${isActive ? 'active' : ''}`}
                  onClick={() => handleNav(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="header-actions">
            <div className="lang-toggle" role="group" aria-label="Language toggle">
              <button
                type="button"
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
              >
                English
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === 'kn' ? 'active' : ''}`}
                onClick={() => setLang('kn')}
                aria-pressed={lang === 'kn'}
              >
                ಕನ್ನಡ
              </button>
            </div>

            <button
              type="button"
              className="btn btn-sm btn-outline"
              style={{ display: 'none' }}
            >
              Admin
            </button>

            <button
              type="button"
              className="menu-toggle-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Active Service Alert Banner */}
      {topAlert && !bannerDismissed && (
        <div className="alert-banner" role="region" aria-label="Service alert banner">
          <div className="container alert-banner-inner">
            <div className="alert-banner-content">
              <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <div>
                <strong>{topAlert.severity} (Demo data):</strong> {topAlert.title} —{' '}
                <span>{topAlert.affected}</span>
              </div>
            </div>
            <div className="alert-banner-actions">
              <button
                type="button"
                className="btn btn-sm btn-saffron"
                onClick={() => handleNav('alerts')}
              >
                View All Alerts ({activeAlerts.length})
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => setBannerDismissed(true)}
                aria-label="Dismiss service alert banner"
              >
                <X size={15} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <strong style={{ color: '#0f294a', fontFamily: 'var(--font-headline)' }}>
                {t.brandName}
              </strong>
              <button
                type="button"
                className="menu-toggle-btn"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={20} />
              </button>
            </div>
            <p style={{ fontSize: '0.78rem', color: '#44474e', margin: '0 0 8px' }}>
              Language: <strong>{t.langNotice}</strong> • Demo data
            </p>
            {drawerNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = pageState.page === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-link-btn drawer-nav-btn ${isActive ? 'active' : ''}`}
                  onClick={() => handleNav(item.id)}
                >
                  <Icon size={18} aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main style={{ flex: 1 }}>{children}</main>

      {/* Shared Civic Footer (Matches Reference Shell) */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 6,
                  background: '#0f294a',
                  color: '#fff',
                  display: 'grid',
                  placeItems: 'center',
                }}
                aria-hidden="true"
              >
                <Bus size={19} />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-headline)', fontWeight: 700, fontSize: '0.98rem', color: '#191c1e' }}>
                  {t.brandName}
                </div>
                <div style={{ fontSize: '0.78rem', color: '#44474e' }}>
                  Public Transit Information Portal • Hassan, Karnataka
                </div>
              </div>
            </div>

            <div className="footer-nav-row">
              <button type="button" className="footer-link-btn" onClick={() => handleNav('routes')}>
                Bus Routes
              </button>
              <button type="button" className="footer-link-btn" onClick={() => handleNav('stops')}>
                Nearby Stops
              </button>
              <button type="button" className="footer-link-btn" onClick={() => handleNav('fares')}>
                Fare Guide
              </button>
              <button type="button" className="footer-link-btn" onClick={() => handleNav('tourist')}>
                Tourist Travel
              </button>
              <button type="button" className="footer-link-btn" onClick={() => handleNav('help')}>
                Contact &amp; Help
              </button>
              <button type="button" className="footer-link-btn" onClick={() => handleNav('admin')}>
                Admin UI
              </button>
            </div>
          </div>

          <div className="footer-bottom-row">
            <span>{t.footer.disclaimer}</span>
            <span>Sample interface • Demo data only</span>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav" aria-label="Mobile quick navigation">
        {[
          { id: 'home', label: t.nav.home, icon: Home },
          { id: 'routes', label: t.nav.routes, icon: Bus },
          { id: 'stops', label: t.nav.stops, icon: MapPin },
          { id: 'fares', label: t.nav.fares, icon: Calculator },
        ].map((item) => {
          const Icon = item.icon;
          const isActive =
            pageState.page === item.id ||
            (pageState.page === 'route-detail' && item.id === 'routes');
          return (
            <button
              key={item.id}
              type="button"
              className={`bottom-nav-btn ${isActive ? 'active' : ''}`}
              onClick={() => handleNav(item.id)}
            >
              <span className="bottom-nav-icon">
                <Icon size={19} aria-hidden="true" />
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
        <button
          type="button"
          className="bottom-nav-btn"
          onClick={() => setDrawerOpen(true)}
        >
          <span className="bottom-nav-icon">
            <Menu size={19} aria-hidden="true" />
          </span>
          <span>{t.nav.more}</span>
        </button>
      </nav>
    </div>
  );
}
