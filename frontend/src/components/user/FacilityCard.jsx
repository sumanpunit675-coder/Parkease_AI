import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Clock, Car } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';

export default function FacilityCard({ facility }) {
  const availableCount = facility.slots.filter((s) => s.status === 'available').length;
  const totalCount = facility.slots.length;

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
        <div>
          <h3 style={{ fontSize: '1.08rem', fontWeight: 700 }}>{facility.name}</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
            <MapPin size={14} /> {facility.area} • {facility.distanceKm} km away
          </p>
        </div>
        <StatusBadge status={availableCount > 0 ? 'available' : 'occupied'} />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <Star size={14} color="#d97706" fill="#d97706" /> {facility.rating}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <Clock size={14} /> {facility.hours}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <Car size={14} /> {availableCount}/{totalCount} slots free
        </span>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {facility.vehicleTypes.map((vt) => (
          <span key={vt} className="badge badge-neutral">{vt}</span>
        ))}
        {facility.amenities.slice(0, 2).map((a) => (
          <span key={a} className="badge badge-info">{a}</span>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: 10, borderTop: '1px solid var(--border)' }}>
        <div>
          <strong style={{ fontSize: '1.15rem', color: 'var(--primary)' }}>₹{facility.pricePerHour}</strong>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}> / hour</span>
        </div>
        <Link to={`/user/facilities/${facility.id}`} className="btn btn-primary btn-sm">
          View & Book
        </Link>
      </div>
    </div>
  );
}
