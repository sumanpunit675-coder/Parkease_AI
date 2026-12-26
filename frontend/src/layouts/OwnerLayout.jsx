import React from 'react';
import { Link } from 'react-router-dom';

// Next phase placeholder for Parking Owner module
export default function OwnerLayout() {
  return (
    <div style={{ padding: 40, textAlign: 'center' }}>
      <h2>Parking Owner Module</h2>
      <p style={{ color: 'var(--text-muted)', marginTop: 8 }}>
        Planned for the next phase. Please use the Driver / User portal for now.
      </p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: 18 }}>
        Return Home
      </Link>
    </div>
  );
}
