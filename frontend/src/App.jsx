import React, { useState } from 'react';
import AppRoutes from './routes/AppRoutes';
import { INITIAL_FACILITIES, INITIAL_BOOKINGS, INITIAL_VEHICLES } from './data/demoData';

export default function App() {
  const [facilities, setFacilities] = useState(INITIAL_FACILITIES);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [vehicles, setVehicles] = useState(INITIAL_VEHICLES);

  const handleCreateBooking = (data) => {
    const newBooking = {
      ...data,
      id: `PK-2026-${Math.floor(1100 + Math.random() * 8800)}`,
      status: 'upcoming',
    };
    setBookings((prev) => [newBooking, ...prev]);
    setFacilities((prev) =>
      prev.map((fac) =>
        fac.id !== data.facilityId
          ? fac
          : {
              ...fac,
              slots: fac.slots.map((s) =>
                s.id === data.slotId ? { ...s, status: 'reserved' } : s
              ),
            }
      )
    );
    return newBooking;
  };

  const handleCancelBooking = (bookingId) => {
    const target = bookings.find((b) => b.id === bookingId);
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b))
    );
    if (target) {
      setFacilities((prev) =>
        prev.map((fac) =>
          fac.id !== target.facilityId
            ? fac
            : {
                ...fac,
                slots: fac.slots.map((s) =>
                  s.id === target.slotId ? { ...s, status: 'available' } : s
                ),
              }
        )
      );
    }
  };

  const handleAddVehicle = (vehicle) => {
    setVehicles((prev) => [{ ...vehicle, id: `veh-${Date.now()}` }, ...prev]);
  };

  const handleUpdateVehicle = (id, updated) => {
    setVehicles((prev) => prev.map((v) => (v.id === id ? { ...v, ...updated } : v)));
  };

  const handleDeleteVehicle = (id) => {
    setVehicles((prev) => prev.filter((v) => v.id !== id));
  };

  return (
    <AppRoutes
      facilities={facilities}
      bookings={bookings}
      vehicles={vehicles}
      onCreateBooking={handleCreateBooking}
      onCancelBooking={handleCancelBooking}
      onAddVehicle={handleAddVehicle}
      onUpdateVehicle={handleUpdateVehicle}
      onDeleteVehicle={handleDeleteVehicle}
    />
  );
}
