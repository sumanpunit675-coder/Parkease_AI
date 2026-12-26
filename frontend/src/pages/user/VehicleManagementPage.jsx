import React, { useState } from 'react';
import { Car, Trash2, Edit3 } from 'lucide-react';
import PageTitle from '../../components/common/PageTitle';

export default function VehicleManagementPage({ vehicles, onAddVehicle, onUpdateVehicle, onDeleteVehicle }) {
  const [nickname, setNickname] = useState('');
  const [regNumber, setRegNumber] = useState('');
  const [type, setType] = useState('Car');
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!regNumber.trim()) return;
    const payload = {
      nickname: nickname.trim() || `${type} Vehicle`,
      regNumber: regNumber.trim().toUpperCase(),
      type,
    };
    if (editingId) {
      onUpdateVehicle(editingId, payload);
      setEditingId(null);
    } else {
      onAddVehicle(payload);
    }
    setNickname('');
    setRegNumber('');
    setType('Car');
  };

  const startEdit = (v) => {
    setEditingId(v.id);
    setNickname(v.nickname);
    setRegNumber(v.regNumber);
    setType(v.type);
  };

  return (
    <div>
      <PageTitle title="Vehicle Management" subtitle="Add, edit, or remove vehicles for quick selection during slot booking." />

      <div className="grid grid-3">
        <form className="card" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14, height: 'fit-content' }}>
          <h3 style={{ fontSize: '1.05rem' }}>{editingId ? 'Edit Vehicle' : 'Add New Vehicle'}</h3>
          <div className="form-group">
            <label>Vehicle Nickname</label>
            <input className="input" placeholder="e.g. Daily Sedan" value={nickname} onChange={(e) => setNickname(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Registration Number</label>
            <input className="input" placeholder="e.g. UP16AB1234" value={regNumber} onChange={(e) => setRegNumber(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Vehicle Type</label>
            <select className="select" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="Car">Car</option>
              <option value="SUV">SUV</option>
              <option value="Bike">Bike</option>
              <option value="EV">EV</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              {editingId ? 'Save Changes' : 'Add Vehicle'}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setEditingId(null);
                  setNickname('');
                  setRegNumber('');
                  setType('Car');
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="card" style={{ gridColumn: 'span 2' }}>
          <h3 style={{ fontSize: '1.05rem', marginBottom: 14 }}>Your Saved Vehicles ({vehicles.length})</h3>
          <div className="grid grid-2">
            {vehicles.map((v) => (
              <div key={v.id} style={{ border: '1px solid var(--border)', borderRadius: 12, padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Car size={18} color="var(--primary)" />
                    <strong>{v.regNumber}</strong>
                  </div>
                  <span className="badge badge-info">{v.type}</span>
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>{v.nickname}</div>
                <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                  <button className="btn btn-outline btn-sm" onClick={() => startEdit(v)}>
                    <Edit3 size={14} /> Edit
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => onDeleteVehicle(v.id)}>
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
          {vehicles.length === 0 && (
            <p style={{ color: 'var(--text-muted)', padding: 16 }}>No vehicles saved yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
