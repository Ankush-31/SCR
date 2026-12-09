import React, { useMemo, useState } from 'react';
import { AlertTriangle, CloudRain, Calendar, Construction, ShieldAlert } from 'lucide-react';
import { useTransit } from '../../backend/state/TransitContext';
import { DemoBadge, DemoNotice } from '../components/DemoBadge';
import { EmptyState } from '../components/StateBlocks';

const ALERT_TYPES = ['All', 'Diversions', 'Weather', 'Closures', 'Special Events'];

export function AlertsPage() {
  const { alerts, navigate } = useTransit();
  const [typeFilter, setTypeFilter] = useState('All');

  const activeAlerts = useMemo(
    () =>
      alerts.filter(
        (a) => a.active && (typeFilter === 'All' || a.type === typeFilter)
      ),
    [alerts, typeFilter]
  );

  const getIcon = (type) => {
    if (type === 'Weather') return CloudRain;
    if (type === 'Closures') return ShieldAlert;
    if (type === 'Special Events') return Calendar;
    return Construction;
  };

  const severityBadge = (sev) => {
    if (sev === 'Closure') return 'badge-danger';
    if (sev === 'Diversion') return 'badge-saffron';
    return 'badge-navy';
  };

  return (
    <div className="main-content container">
      <div className="section-header">
        <div>
          <h1 className="section-title" style={{ fontSize: '1.55rem' }}>
            Service Alerts &amp; Notices
          </h1>
          <p className="section-desc">
            Sample road diversions, monsoon advisories, temporary closures, and local event updates in Hassan.
          </p>
        </div>
        <DemoBadge label="Sample Notices Only" />
      </div>

      <div className="chip-row section-block" role="group" aria-label="Filter alert category">
        {ALERT_TYPES.map((type) => (
          <button
            key={type}
            type="button"
            className={`filter-chip ${typeFilter === type ? 'active' : ''}`}
            onClick={() => setTypeFilter(type)}
          >
            {type}
          </button>
        ))}
      </div>

      {activeAlerts.length === 0 ? (
        <EmptyState
          title={`No active "${typeFilter}" alerts`}
          description="There are currently no demo notices in this category."
          actionLabel="View All Alerts"
          onAction={() => setTypeFilter('All')}
        />
      ) : (
        <div style={{ display: 'grid', gap: 14 }}>
          {activeAlerts.map((alert) => {
            const Icon = getIcon(alert.type);
            return (
              <article key={alert.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', marginBottom: 8 }}>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <span className={`badge ${severityBadge(alert.severity)}`}>
                      <AlertTriangle size={13} aria-hidden="true" />
                      {alert.severity}
                    </span>
                    <span className="badge badge-neutral">
                      <Icon size={13} aria-hidden="true" />
                      {alert.type}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: '#486581' }}>{alert.updated}</span>
                </div>

                <h2 style={{ margin: '0 0 6px', fontSize: '1.12rem', color: '#092748' }}>
                  {alert.title}
                </h2>
                <p style={{ margin: '0 0 10px', color: '#334e68', fontSize: '0.94rem' }}>
                  {alert.summary}
                </p>
                <div style={{ fontSize: '0.85rem', color: '#0f3d6e', fontWeight: 600 }}>
                  Affected: {alert.affected}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div style={{ marginTop: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <DemoNotice>
          Notices above are demo examples. You can add or resolve alerts in the{' '}
          <button
            type="button"
            className="footer-link-btn"
            style={{ color: '#0f3d6e', fontWeight: 700, textDecoration: 'underline', padding: 0 }}
            onClick={() => navigate('admin')}
          >
            Admin Dashboard Mockup
          </button>
          .
        </DemoNotice>
      </div>
    </div>
  );
}
