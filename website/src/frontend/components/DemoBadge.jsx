import React from 'react';
import { Info } from 'lucide-react';

export function DemoBadge({ label = 'Demo / Sample Data' }) {
  return (
    <span className="badge badge-saffron" title="Illustrative sample data only">
      <Info size={13} aria-hidden="true" />
      {label}
    </span>
  );
}

export function DemoNotice({ children, variant = 'demo' }) {
  const cls =
    variant === 'info'
      ? 'notice-box notice-info'
      : variant === 'success'
      ? 'notice-box notice-success'
      : variant === 'error'
      ? 'notice-box notice-error'
      : 'notice-box notice-demo';

  return (
    <div className={cls} role={variant === 'error' ? 'alert' : 'note'}>
      <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}
