import React, { useState } from 'react';
import { Camera, RefreshCw } from 'lucide-react';
import PageTitle from '../../components/common/PageTitle';
import DemoNotice from '../../components/common/DemoNotice';
import StatusBadge from '../../components/common/StatusBadge';
import { INITIAL_DETECTIONS } from '../../data/demoData';

export default function AiMonitoringPage({ facilities }) {
  const [detections, setDetections] = useState(INITIAL_DETECTIONS);
  const [tick, setTick] = useState(0);

  const simulateUpdate = () => {
    const nextNum = tick + 1;
    setTick(nextNum);
    const newEvent = {
      id: `det-live-${nextNum}`,
      camera: nextNum % 2 === 0 ? 'CAM-01 Entry Gate' : 'CAM-02 Exit Gate',
      plate: `UP16AI${1020 + nextNum}`,
      vehicleType: nextNum % 3 === 0 ? 'Bike' : 'Car',
      confidence: `${(95 + (nextNum % 4) * 0.9).toFixed(1)}%`,
      slot: `A0${(nextNum % 8) + 1}`,
      time: 'Just now',
      event: nextNum % 2 === 0 ? 'Entry Detected' : 'Slot Freed',
    };
    setDetections((prev) => [newEvent, ...prev.slice(0, 5)]);
  };

  const totals = facilities.reduce(
    (acc, f) => {
      acc.total += f.slots.length;
      acc.available += f.slots.filter((s) => s.status === 'available').length;
      acc.occupied += f.slots.filter((s) => s.status === 'occupied').length;
      return acc;
    },
    { total: 0, available: 0, occupied: 0 }
  );

  return (
    <div>
      <PageTitle
        title="AI Monitoring (Driver View)"
        subtitle="Real-time demo overview of parking occupancy, vehicle detection events, and estimated availability."
        actions={
          <button className="btn btn-primary" onClick={simulateUpdate}>
            <RefreshCw size={16} /> Simulate AI Update
          </button>
        }
      />
      <DemoNotice text="Simulated AI computer-vision feed for frontend demo purposes." />

      <div className="grid grid-3" style={{ marginBottom: 20 }}>
        <div className="card">
          <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>Total Monitored Slots</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{totals.total}</div>
        </div>
        <div className="card">
          <div style={{ fontSize: '0.84rem', color: 'var(--success)' }}>Currently Available</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--success)' }}>{totals.available}</div>
        </div>
        <div className="card">
          <div style={{ fontSize: '0.84rem', color: 'var(--danger)' }}>Currently Occupied</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--danger)' }}>{totals.occupied}</div>
        </div>
      </div>

      <div className="grid grid-2" style={{ marginBottom: 20 }}>
        {facilities.map((f) => {
          const total = f.slots.length;
          const free = f.slots.filter((s) => s.status === 'available').length;
          const occPct = Math.round(((total - free) / total) * 100);
          const congestion = occPct >= 75 ? 'high' : occPct >= 45 ? 'moderate' : 'low';
          const barColor = occPct >= 75 ? 'var(--danger)' : occPct >= 45 ? 'var(--warning)' : 'var(--success)';

          return (
            <div key={f.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <h3 style={{ fontSize: '1rem' }}>{f.name}</h3>
                <StatusBadge status={congestion} />
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: 10 }}>
                {free} of {total} slots available • Est. occupancy: {occPct}%
              </p>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${occPct}%`, background: barColor }} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="card">
        <h3 style={{ fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <Camera size={18} color="var(--primary)" /> Vehicle Detection Demo Feed
        </h3>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Camera</th>
                <th>Detected Plate</th>
                <th>Type</th>
                <th>Slot</th>
                <th>Confidence</th>
                <th>Event</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {detections.map((d) => (
                <tr key={d.id}>
                  <td>{d.camera}</td>
                  <td><strong>{d.plate}</strong></td>
                  <td>{d.vehicleType}</td>
                  <td>{d.slot}</td>
                  <td>{d.confidence}</td>
                  <td><StatusBadge status={d.event === 'Slot Freed' ? 'available' : 'active'} /></td>
                  <td>{d.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
