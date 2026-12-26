import React from 'react';
import StatusBadge from '../common/StatusBadge';

export default function BookingTable({ bookings, onView, onCancel }) {
  if (!bookings.length) {
    return (
      <div style={{ padding: 28, textAlign: 'center', color: 'var(--text-muted)' }}>
        No bookings found in this category.
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Booking ID</th>
            <th>Facility</th>
            <th>Slot</th>
            <th>Vehicle</th>
            <th>Date & Time</th>
            <th>Amount</th>
            <th>Status</th>
            {(onView || onCancel) && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>
              <td><strong>{b.id}</strong></td>
              <td>{b.facilityName}</td>
              <td>{b.slotId}</td>
              <td>{b.vehicleReg} ({b.vehicleType})</td>
              <td>{b.date} • {b.startTime} ({b.durationHours}h)</td>
              <td>₹{b.amount}</td>
              <td><StatusBadge status={b.status} /></td>
              {(onView || onCancel) && (
                <td>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {onView && (
                      <button className="btn btn-outline btn-sm" onClick={() => onView(b)}>
                        Details
                      </button>
                    )}
                    {onCancel && (b.status === 'upcoming' || b.status === 'active') && (
                      <button className="btn btn-danger btn-sm" onClick={() => onCancel(b.id)}>
                        Cancel
                      </button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
