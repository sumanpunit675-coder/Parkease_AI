import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { MapPin, Clock, Star, ArrowLeft } from 'lucide-react';
import PageTitle from '../../components/common/PageTitle';

export default function FacilityDetailsPage({ facilities, vehicles, onCreateBooking }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const facility = facilities.find((f) => f.id === id) || facilities[0];

  const [selectedSlot, setSelectedSlot] = useState('');
  const [vehicleId, setVehicleId] = useState(vehicles[0]?.id || '');
  const [date, setDate] = useState('2026-12-27');
  const [startTime, setStartTime] = useState('10:00');
  const [durationHours, setDurationHours] = useState(2);

  if (!facility) {
    return <div className="card">Facility not found.</div>;
  }

  const availableCount = facility.slots.filter((s) => s.status === 'available').length;
  const occupiedCount = facility.slots.filter((s) => s.status === 'occupied').length;
  const reservedCount = facility.slots.filter((s) => s.status === 'reserved').length;
  const estimatedCost = facility.pricePerHour * Number(durationHours || 1);

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!selectedSlot) return;
    const chosenVehicle = vehicles.find((v) => v.id === vehicleId) || vehicles[0];
    const booking = onCreateBooking({
      facilityId: facility.id,
      facilityName: facility.name,
      address: facility.address,
      slotId: selectedSlot,
      vehicleReg: chosenVehicle ? chosenVehicle.regNumber : 'UP16DEMO01',
      vehicleType: chosenVehicle ? chosenVehicle.type : 'Car',
      date,
      startTime,
      durationHours: Number(durationHours),
      amount: estimatedCost,
    });
    navigate(`/user/booking-confirmation/${booking.id}`);
  };

  return (
    <div>
      <Link to="/user/find-parking" className="btn btn-outline btn-sm" style={{ marginBottom: 14 }}>
        <ArrowLeft size={15} /> Back to Find Parking
      </Link>

      <PageTitle
        title={facility.name}
        subtitle={`${facility.address} • ${facility.hours}`}
      />

      <div className="grid grid-3">
        <div className="card" style={{ gridColumn: 'span 2' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginBottom: 16, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><MapPin size={15} /> {facility.area}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Clock size={15} /> {facility.hours}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Star size={15} color="#d97706" fill="#d97706" /> {facility.rating}</span>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
            {facility.amenities.map((a) => (
              <span key={a} className="badge badge-info">{a}</span>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
            <h3 style={{ fontSize: '1.05rem' }}>Select a Parking Slot</h3>
            <div style={{ display: 'flex', gap: 12, fontSize: '0.8rem' }}>
              <span style={{ color: 'var(--success)', fontWeight: 600 }}>● Available ({availableCount})</span>
              <span style={{ color: 'var(--danger)', fontWeight: 600 }}>● Occupied ({occupiedCount})</span>
              <span style={{ color: 'var(--warning)', fontWeight: 600 }}>● Reserved ({reservedCount})</span>
            </div>
          </div>

          <div className="slot-grid">
            {facility.slots.map((slot) => {
              const isSelected = selectedSlot === slot.id;
              const disabled = slot.status !== 'available';
              const cls = isSelected
                ? 'slot-btn slot-selected'
                : `slot-btn slot-${slot.status}`;
              return (
                <button
                  key={slot.id}
                  type="button"
                  disabled={disabled}
                  className={cls}
                  onClick={() => setSelectedSlot(slot.id)}
                >
                  <span>{slot.id}</span>
                  <span style={{ fontSize: '0.7rem', fontWeight: 500 }}>
                    {isSelected ? 'Selected' : slot.status}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <form className="card" onSubmit={handleConfirm} style={{ display: 'flex', flexDirection: 'column', gap: 14, height: 'fit-content' }}>
          <h3 style={{ fontSize: '1.05rem' }}>Booking Summary</h3>

          <div style={{ padding: 12, borderRadius: 10, background: 'var(--surface-alt)', fontSize: '0.9rem' }}>
            <div>Selected Slot: <strong>{selectedSlot || 'None selected'}</strong></div>
            <div>Rate: <strong>₹{facility.pricePerHour}/hr</strong></div>
          </div>

          <div className="form-group">
            <label>Select Vehicle</label>
            <select className="select" value={vehicleId} onChange={(e) => setVehicleId(e.target.value)}>
              {vehicles.map((v) => (
                <option key={v.id} value={v.id}>{v.regNumber} — {v.nickname} ({v.type})</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Date</label>
            <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
          </div>

          <div className="grid grid-2" style={{ gap: 10 }}>
            <div className="form-group">
              <label>Start Time</label>
              <input className="input" type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Duration (hrs)</label>
              <select className="select" value={durationHours} onChange={(e) => setDurationHours(e.target.value)}>
                {[1, 2, 3, 4, 6, 8].map((h) => (
                  <option key={h} value={h}>{h} hr{h > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--border)' }}>
            <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Estimated Total</span>
            <strong style={{ fontSize: '1.35rem', color: 'var(--primary)' }}>₹{estimatedCost}</strong>
          </div>

          <button type="submit" className="btn btn-primary" disabled={!selectedSlot}>
            Confirm Demo Booking
          </button>
        </form>
      </div>
    </div>
  );
}
