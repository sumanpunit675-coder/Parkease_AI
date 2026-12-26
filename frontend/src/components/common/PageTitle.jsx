import React from 'react';

export default function PageTitle({ title, subtitle, actions }) {
  return (
    <div className="page-title-bar">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {actions && <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>{actions}</div>}
    </div>
  );
}
