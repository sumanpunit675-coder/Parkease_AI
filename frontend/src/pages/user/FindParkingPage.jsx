import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageTitle from '../../components/common/PageTitle';
import FacilityCard from '../../components/user/FacilityCard';

export default function FindParkingPage({ facilities }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState('all');
  const [vehicleType, setVehicleType] = useState('all');
  const [onlyAvailable, setOnlyAvailable] = useState(true);
  const [sortBy, setSortBy] = useState('distance');
  const [selectedPin, setSelectedPin] = useState(facilities[0]?.id || null);

  const filtered = useMemo(() => {
    return facilities
      .filter((f) => {
        const matchesQuery =
          !query.trim() ||
          f.name.toLowerCase().includes(query.toLowerCase()) ||
          f.area.toLowerCase().includes(query.toLowerCase());
        const matchesPrice = maxPrice === 'all' || f.pricePerHour <= Number(maxPrice);
        const matchesType = vehicleType === 'all' || f.vehicleTypes.includes(vehicleType);
        const freeCount = f.slots.filter((s) => s.status === 'available').length;
        const matchesAvail = !onlyAvailable || freeCount > 0;
        return matchesQuery && matchesPrice && matchesType && matchesAvail;
      })
      .sort((a, b) => {
        if (sortBy === 'price') return a.pricePerHour - b.pricePerHour;
        if (sortBy === 'rating') return b.rating - a.rating;
        return a.distanceKm - b.distanceKm;
      });
  }, [facilities, query, maxPrice, vehicleType, onlyAvailable, sortBy]);

  return (
    <div>
      <PageTitle
        title="Find Parking"
        subtitle="Search nearby parking hubs, filter by vehicle type or price, and inspect availability on the map."
      />

      <div className="card" style={{ marginBottom: 18 }}>
        <div className="grid grid-4" style={{ alignItems: 'end' }}>
          <div className="form-group">
            <label>Location / Area</label>
            <input
              className="input"
              placeholder="Search Sector 62, Noida..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Max Price / Hour</label>
            <select className="select" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}>
              <option value="all">Any Price</option>
              <option value="30">Up to ₹30/hr</option>
              <option value="40">Up to ₹40/hr</option>
              <option value="50">Up to ₹50/hr</option>
            </select>
          </div>
          <div className="form-group">
            <label>Vehicle Type</label>
            <select className="select" value={vehicleType} onChange={(e) => setVehicleType(e.target.value)}>
              <option value="all">All Vehicles</option>
              <option value="Car">Car</option>
              <option value="SUV">SUV</option>
              <option value="Bike">Bike</option>
              <option value="EV">EV</option>
            </select>
          </div>
          <div className="form-group">
            <label>Sort By</label>
            <select className="select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="distance">Distance (Nearest)</option>
              <option value="price">Price (Lowest)</option>
              <option value="rating">Rating (Highest)</option>
            </select>
          </div>
        </div>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 14, fontSize: '0.88rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={onlyAvailable} onChange={(e) => setOnlyAvailable(e.target.checked)} />
          Show only facilities with available slots
        </label>
      </div>

      <div className="map-box" style={{ marginBottom: 20 }}>
        <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Interactive Area Map Preview (click a pin to view)
        </div>
        {filtered.map((f) => {
          const free = f.slots.filter((s) => s.status === 'available').length;
          return (
            <button
              key={f.id}
              type="button"
              className={`map-pin ${selectedPin === f.id ? 'active' : ''}`}
              style={{ top: f.mapPos.top, left: f.mapPos.left, border: 'none' }}
              onClick={() => {
                setSelectedPin(f.id);
                navigate(`/user/facilities/${f.id}`);
              }}
            >
              {f.name.split(' ')[0]} • ₹{f.pricePerHour} ({free} free)
            </button>
          );
        })}
      </div>

      <div className="grid grid-2">
        {filtered.map((facility) => (
          <FacilityCard key={facility.id} facility={facility} />
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: 36, color: 'var(--text-muted)' }}>
          No parking facilities match your current filters.
        </div>
      )}
    </div>
  );
}
