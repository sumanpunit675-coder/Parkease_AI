import React, { useState } from 'react';
import PageTitle from '../../components/common/PageTitle';
import BookingTable from '../../components/user/BookingTable';
import StatusBadge from '../../components/common/StatusBadge';

const TABS = ['all', 'upcoming', 'active', 'completed', 'cancelled'];

export default function MyBookingsPage({ bookings, onCancelBooking }) {
  const [tab, setTab] = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = tab === 'all' ? bookings : bookings.filter((b) => b.status === tab);

  return (
    <div>
      <PageTitle title="My Bookings" subtitle="View upcoming, active, completed, or cancelled parking reservations." />

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            className={`btn btn-sm ${tab === t ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setTab(t)}
            style={{ textTransform: 'capitalize' }}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="card">
        <BookingTable bookings={filtered} onView={setSelected} onCancel={onCancelBooking} />
      </div>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: 14 }}>Booking Details — {selected.id}</h3>
            <div style={{ display: 'grid', gap: 10, fontSize: '0.92rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Facility</span><strong>{selected.facilityName}</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Slot</span><strong>{selected.slotId}</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Vehicle</span><strong>{selected.vehicleReg} ({selected.vehicleType})</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Date & Time</span><strong>{selected.date} • {selected.startTime}</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Amount</span><strong>₹{selected.amount}</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span>Status</span><StatusBadge status={selected.status} /></div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
              <button className="btn btn-outline" onClick={() => setSelected(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
