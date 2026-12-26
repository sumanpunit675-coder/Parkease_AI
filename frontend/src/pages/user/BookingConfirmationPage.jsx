import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, QrCode } from 'lucide-react';
import PageTitle from '../../components/common/PageTitle';
import StatusBadge from '../../components/common/StatusBadge';

export default function BookingConfirmationPage({ bookings }) {
  const { bookingId } = useParams();
  const booking = bookings.find((b) => b.id === bookingId) || bookings[0];

  if (!booking) {
    return (
      <div className="card">
        <p>Booking not found.</p>
        <Link to="/user/bookings" className="btn btn-primary" style={{ marginTop: 12 }}>Go to My Bookings</Link>
      </div>
    );
  }

  return (
    <div>
      <PageTitle title="Booking Confirmed" subtitle="Show this digital QR-style demo pass at the parking entry gate." />

      <div className="card" style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center', padding: 32 }}>
        <CheckCircle2 size={48} color="var(--success)" style={{ marginBottom: 10 }} />
        <h2 style={{ marginBottom: 6 }}>Slot {booking.slotId} Reserved!</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>
          Booking ID: <strong>{booking.id}</strong>
        </p>

        <div style={{ width: 170, height: 170, margin: '0 auto 22px', borderRadius: 16, border: '2px dashed var(--primary)', background: 'var(--primary-soft)', display: 'grid', placeItems: 'center', color: 'var(--primary)' }}>
          <div style={{ textAlign: 'center' }}>
            <QrCode size={84} />
            <div style={{ fontSize: '0.75rem', fontWeight: 700, marginTop: 4 }}>DEMO PASS</div>
          </div>
        </div>

        <div style={{ textAlign: 'left', background: 'var(--surface-alt)', borderRadius: 12, padding: 18, display: 'grid', gap: 10, fontSize: '0.92rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Facility</span><strong>{booking.facilityName}</strong></div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Selected Slot</span><strong>{booking.slotId}</strong></div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Vehicle</span><strong>{booking.vehicleReg} ({booking.vehicleType})</strong></div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Date & Time</span><strong>{booking.date} • {booking.startTime}</strong></div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Duration</span><strong>{booking.durationHours} hr(s)</strong></div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Total Amount</span><strong>₹{booking.amount}</strong></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span>Status</span><StatusBadge status={booking.status} /></div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 22, flexWrap: 'wrap' }}>
          <Link to="/user/bookings" className="btn btn-primary">View My Bookings</Link>
          <Link to="/user/find-parking" className="btn btn-outline">Book Another Slot</Link>
        </div>
      </div>
    </div>
  );
}
