import React, { useState } from 'react';
import {
  AlertTriangle,
  Bus,
  Calculator,
  FileWarning,
  MapPin,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import { ROUTE_CATEGORIES } from '../../backend/data/hassanData';
import { useTransit } from '../../backend/state/TransitContext';
import { DemoBadge, DemoNotice } from '../components/DemoBadge';

const ADMIN_TABS = [
  { id: 'routes', label: 'Routes', icon: Bus },
  { id: 'stops', label: 'Stops', icon: MapPin },
  { id: 'alerts', label: 'Alerts', icon: AlertTriangle },
  { id: 'fares', label: 'Fares', icon: Calculator },
  { id: 'reports', label: 'Reports', icon: FileWarning },
];

export function AdminPage() {
  const {
    routes,
    stops,
    alerts,
    fareSlabs,
    setFareSlabs,
    reports,
    toggleRouteActive,
    addDemoRoute,
    toggleStopFlag,
    addAlert,
    toggleAlertActive,
    updateReportStatus,
  } = useTransit();

  const [activeTab, setActiveTab] = useState('routes');

  // Add Route Form State
  const [newRouteNum, setNewRouteNum] = useState('');
  const [newRouteName, setNewRouteName] = useState('');
  const [newRouteCat, setNewRouteCat] = useState(ROUTE_CATEGORIES[0]);
  const [newRouteAccessible, setNewRouteAccessible] = useState(true);

  // Add Alert Form State
  const [alertTitle, setAlertTitle] = useState('');
  const [alertSummary, setAlertSummary] = useState('');
  const [alertType, setAlertType] = useState('Diversions');
  const [alertSeverity, setAlertSeverity] = useState('Advisory');
  const [alertAffected, setAlertAffected] = useState('');

  const handleAddRoute = (e) => {
    e.preventDefault();
    if (!newRouteNum.trim() || !newRouteName.trim()) return;
    addDemoRoute({
      number: newRouteNum,
      name: newRouteName,
      category: newRouteCat,
      accessible: newRouteAccessible,
    });
    setNewRouteNum('');
    setNewRouteName('');
  };

  const handleAddAlert = (e) => {
    e.preventDefault();
    if (!alertTitle.trim() || !alertSummary.trim()) return;
    addAlert({
      title: alertTitle.trim(),
      summary: alertSummary.trim(),
      type: alertType,
      severity: alertSeverity,
      affected: alertAffected.trim() || 'Hassan City Area',
    });
    setAlertTitle('');
    setAlertSummary('');
    setAlertAffected('');
  };

  return (
    <div className="main-content container">
      <div className="section-header">
        <div>
          <h1 className="section-title" style={{ fontSize: '1.55rem', display: 'flex', alignItems: 'center', gap: 8 }}>
            <ShieldCheck size={24} color="#0f3d6e" aria-hidden="true" />
            Admin Dashboard Mockup
          </h1>
          <p className="section-desc">
            UI-only management console for routes, stops, alerts, fare slabs, and user reports.
          </p>
        </div>
        <DemoBadge label="UI-Only Mockup • No Auth" />
      </div>

      <div className="section-block">
        <DemoNotice variant="info">
          <strong>No Real Authentication or Backend:</strong> Changes made here (such as publishing
          an alert, toggling a route, or updating fare slabs) update the in-browser demo state
          immediately so you can test the full user flow. Refreshing the page resets to defaults.
        </DemoNotice>
      </div>

      {/* Admin Tabs */}
      <div className="chip-row section-block" role="tablist" aria-label="Admin management sections">
        {ADMIN_TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`filter-chip ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={15} aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ROUTES TAB */}
      {activeTab === 'routes' && (
        <div style={{ display: 'grid', gap: 16 }}>
          <form className="card" onSubmit={handleAddRoute}>
            <h2 className="section-title" style={{ fontSize: '1.1rem', marginBottom: 12 }}>
              Add Demo Bus Route
            </h2>
            <div className="grid-3">
              <div className="field-group">
                <label className="field-label" htmlFor="adm-rnum">Route Number</label>
                <input
                  id="adm-rnum"
                  className="input-control"
                  placeholder="e.g. 108"
                  value={newRouteNum}
                  onChange={(e) => setNewRouteNum(e.target.value)}
                />
              </div>
              <div className="field-group">
                <label className="field-label" htmlFor="adm-rname">Route Name</label>
                <input
                  id="adm-rname"
                  className="input-control"
                  placeholder="e.g. Ring Road Evening Shuttle"
                  value={newRouteName}
                  onChange={(e) => setNewRouteName(e.target.value)}
                />
              </div>
              <div className="field-group">
                <label className="field-label" htmlFor="adm-rcat">Category</label>
                <select
                  id="adm-rcat"
                  className="select-control"
                  value={newRouteCat}
                  onChange={(e) => setNewRouteCat(e.target.value)}
                >
                  {ROUTE_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, flexWrap: 'wrap', gap: 10 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, fontSize: '0.9rem' }}>
                <input
                  type="checkbox"
                  checked={newRouteAccessible}
                  onChange={(e) => setNewRouteAccessible(e.target.checked)}
                />
                Accessible boarding (Demo)
              </label>
              <button type="submit" className="btn btn-primary btn-sm">
                <Plus size={15} aria-hidden="true" />
                Add Route to Demo List
              </button>
            </div>
          </form>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Route</th>
                  <th>Category</th>
                  <th>Stops</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {routes.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <strong>{r.number}</strong> — {r.name}
                    </td>
                    <td>{r.category}</td>
                    <td>{r.stops.length}</td>
                    <td>
                      <span className={`badge ${r.active ? 'badge-green' : 'badge-neutral'}`}>
                        {r.active ? 'Active' : 'Paused'}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline"
                        onClick={() => toggleRouteActive(r.id)}
                      >
                        {r.active ? 'Pause' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* STOPS TAB */}
      {activeTab === 'stops' && (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Stop Name</th>
                <th>Area</th>
                <th>Step-Free</th>
                <th>Shelter</th>
                <th>Demo Controls</th>
              </tr>
            </thead>
            <tbody>
              {stops.map((s) => (
                <tr key={s.id}>
                  <td>
                    <strong>{s.name}</strong>
                    <div style={{ fontSize: '0.78rem', color: '#486581' }}>{s.landmark}</div>
                  </td>
                  <td>{s.area}</td>
                  <td>
                    <span className={`badge ${s.accessible ? 'badge-green' : 'badge-neutral'}`}>
                      {s.accessible ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${s.shelter ? 'badge-navy' : 'badge-neutral'}`}>
                      {s.shelter ? 'Covered' : 'Open'}
                    </span>
                  </td>
                  <td style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline"
                      onClick={() => toggleStopFlag(s.id, 'accessible')}
                    >
                      Toggle Access
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline"
                      onClick={() => toggleStopFlag(s.id, 'shelter')}
                    >
                      Toggle Shelter
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ALERTS TAB */}
      {activeTab === 'alerts' && (
        <div style={{ display: 'grid', gap: 16 }}>
          <form className="card" onSubmit={handleAddAlert}>
            <h2 className="section-title" style={{ fontSize: '1.1rem', marginBottom: 12 }}>
              Publish Demo Service Alert
            </h2>
            <div className="grid-2">
              <div className="field-group">
                <label className="field-label" htmlFor="adm-atitle">Alert Title</label>
                <input
                  id="adm-atitle"
                  className="input-control"
                  placeholder="e.g. Salagame Road Procession Detour"
                  value={alertTitle}
                  onChange={(e) => setAlertTitle(e.target.value)}
                />
              </div>
              <div className="field-group">
                <label className="field-label" htmlFor="adm-aaffected">Affected Routes / Area</label>
                <input
                  id="adm-aaffected"
                  className="input-control"
                  placeholder="e.g. Routes 201, 202"
                  value={alertAffected}
                  onChange={(e) => setAlertAffected(e.target.value)}
                />
              </div>
              <div className="field-group">
                <label className="field-label" htmlFor="adm-atype">Category</label>
                <select
                  id="adm-atype"
                  className="select-control"
                  value={alertType}
                  onChange={(e) => setAlertType(e.target.value)}
                >
                  <option value="Diversions">Diversions</option>
                  <option value="Weather">Weather</option>
                  <option value="Closures">Closures</option>
                  <option value="Special Events">Special Events</option>
                </select>
              </div>
              <div className="field-group">
                <label className="field-label" htmlFor="adm-asev">Severity</label>
                <select
                  id="adm-asev"
                  className="select-control"
                  value={alertSeverity}
                  onChange={(e) => setAlertSeverity(e.target.value)}
                >
                  <option value="Advisory">Advisory</option>
                  <option value="Diversion">Diversion</option>
                  <option value="Closure">Closure</option>
                </select>
              </div>
            </div>
            <div className="field-group" style={{ marginTop: 12 }}>
              <label className="field-label" htmlFor="adm-asum">Summary</label>
              <textarea
                id="adm-asum"
                className="textarea-control"
                style={{ minHeight: 72 }}
                placeholder="Write a clear commuter-friendly notice..."
                value={alertSummary}
                onChange={(e) => setAlertSummary(e.target.value)}
              />
            </div>
            <div style={{ marginTop: 12 }}>
              <button type="submit" className="btn btn-primary btn-sm">
                <Plus size={15} aria-hidden="true" />
                Publish to Banner &amp; Alerts Page
              </button>
            </div>
          </form>

          <div style={{ display: 'grid', gap: 10 }}>
            {alerts.map((a) => (
              <div key={a.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <div>
                  <div style={{ display: 'flex', gap: 8, marginBottom: 4 }}>
                    <span className="badge badge-saffron">{a.severity}</span>
                    <span className={`badge ${a.active ? 'badge-green' : 'badge-neutral'}`}>
                      {a.active ? 'Published' : 'Archived'}
                    </span>
                  </div>
                  <strong>{a.title}</strong>
                  <div style={{ fontSize: '0.84rem', color: '#486581' }}>{a.affected}</div>
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-outline"
                  onClick={() => toggleAlertActive(a.id)}
                >
                  {a.active ? 'Archive' : 'Republish'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FARES TAB */}
      {activeTab === 'fares' && (
        <section className="card">
          <h2 className="section-title" style={{ fontSize: '1.12rem', marginBottom: 6 }}>
            Demo Fare Slab Configuration
          </h2>
          <p className="section-desc" style={{ marginBottom: 14 }}>
            Adjust sample base and per-km rates; the Fare Guide calculator &amp; Journey Results
            update immediately.
          </p>
          <div className="grid-2">
            <div className="field-group">
              <label className="field-label" htmlFor="slab-auto-base">Auto Day Base Fare (₹)</label>
              <input
                id="slab-auto-base"
                type="number"
                className="input-control"
                value={fareSlabs.autoDayBase}
                onChange={(e) =>
                  setFareSlabs({ ...fareSlabs, autoDayBase: Math.max(10, Number(e.target.value) || 0) })
                }
              />
            </div>
            <div className="field-group">
              <label className="field-label" htmlFor="slab-auto-km">Auto Day Per-km Rate (₹)</label>
              <input
                id="slab-auto-km"
                type="number"
                className="input-control"
                value={fareSlabs.autoDayPerKm}
                onChange={(e) =>
                  setFareSlabs({ ...fareSlabs, autoDayPerKm: Math.max(5, Number(e.target.value) || 0) })
                }
              />
            </div>
            <div className="field-group">
              <label className="field-label" htmlFor="slab-taxi-base">Hatchback Taxi Base Fare (₹)</label>
              <input
                id="slab-taxi-base"
                type="number"
                className="input-control"
                value={fareSlabs.taxiHatchBase}
                onChange={(e) =>
                  setFareSlabs({ ...fareSlabs, taxiHatchBase: Math.max(30, Number(e.target.value) || 0) })
                }
              />
            </div>
            <div className="field-group">
              <label className="field-label" htmlFor="slab-taxi-km">Hatchback Taxi Per-km Rate (₹)</label>
              <input
                id="slab-taxi-km"
                type="number"
                className="input-control"
                value={fareSlabs.taxiHatchPerKm}
                onChange={(e) =>
                  setFareSlabs({ ...fareSlabs, taxiHatchPerKm: Math.max(10, Number(e.target.value) || 0) })
                }
              />
            </div>
          </div>
        </section>
      )}

      {/* REPORTS TAB */}
      {activeTab === 'reports' && (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Category &amp; Target</th>
                <th>Description</th>
                <th>Status</th>
                <th>Update</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((rep) => (
                <tr key={rep.id}>
                  <td><strong>{rep.id}</strong></td>
                  <td>
                    <div><strong>{rep.category}</strong></div>
                    <div style={{ fontSize: '0.82rem', color: '#486581' }}>{rep.target}</div>
                  </td>
                  <td>
                    <div>{rep.description}</div>
                    <div style={{ fontSize: '0.78rem', color: '#486581' }}>{rep.createdAt}</div>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        rep.status === 'Resolved'
                          ? 'badge-green'
                          : rep.status === 'In Review'
                          ? 'badge-saffron'
                          : 'badge-danger'
                      }`}
                    >
                      {rep.status}
                    </span>
                  </td>
                  <td>
                    <select
                      aria-label={`Update status for ${rep.id}`}
                      className="select-control"
                      style={{ minHeight: 38, padding: '4px 10px' }}
                      value={rep.status}
                      onChange={(e) => updateReportStatus(rep.id, e.target.value)}
                    >
                      <option value="Open">Open</option>
                      <option value="In Review">In Review</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
