import React from 'react';

const STATUS_MAP = {
  available: 'badge-success',
  active: 'badge-info',
  confirmed: 'badge-success',
  upcoming: 'badge-warning',
  completed: 'badge-neutral',
  cancelled: 'badge-danger',
  occupied: 'badge-danger',
  reserved: 'badge-warning',
  high: 'badge-danger',
  moderate: 'badge-warning',
  low: 'badge-success',
};

export default function StatusBadge({ status }) {
  const key = String(status || '').toLowerCase();
  const cls = STATUS_MAP[key] || 'badge-neutral';
  return <span className={`badge ${cls}`}>{status}</span>;
}
