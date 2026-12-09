import React from 'react';
import { AlertCircle, SearchX, RefreshCw } from 'lucide-react';

export function LoadingCards({ count = 3 }) {
  return (
    <div style={{ display: 'grid', gap: 12 }} aria-busy="true" aria-label="Loading demo results">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="card">
          <div className="skeleton" style={{ height: 18, width: '42%', marginBottom: 12 }} />
          <div className="skeleton" style={{ height: 14, width: '80%', marginBottom: 8 }} />
          <div className="skeleton" style={{ height: 14, width: '60%' }} />
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <div className="empty-state">
      <SearchX
        size={36}
        color="#486581"
        style={{ marginBottom: 10 }}
        aria-hidden="true"
      />
      <h3 style={{ margin: '0 0 6px', color: '#092748' }}>{title}</h3>
      <p style={{ margin: '0 auto 16px', maxWidth: 440, color: '#486581' }}>{description}</p>
      {actionLabel && onAction && (
        <button type="button" className="btn btn-outline" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function ErrorState({ title, description, onRetry }) {
  return (
    <div className="notice-box notice-error" style={{ justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
        <AlertCircle size={20} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
        <div>
          <strong style={{ display: 'block', marginBottom: 2 }}>{title}</strong>
          <span>{description}</span>
        </div>
      </div>
      {onRetry && (
        <button type="button" className="btn btn-sm btn-danger" onClick={onRetry}>
          <RefreshCw size={15} aria-hidden="true" />
          Try Again
        </button>
      )}
    </div>
  );
}
