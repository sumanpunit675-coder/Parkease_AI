import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from '../pages/landing/LandingPage';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import UserLayout from '../layouts/UserLayout';
import OwnerLayout from '../layouts/OwnerLayout';
import DashboardPage from '../pages/user/DashboardPage';
import FindParkingPage from '../pages/user/FindParkingPage';
import FacilityDetailsPage from '../pages/user/FacilityDetailsPage';
import BookingConfirmationPage from '../pages/user/BookingConfirmationPage';
import MyBookingsPage from '../pages/user/MyBookingsPage';
import VehicleManagementPage from '../pages/user/VehicleManagementPage';
import AiMonitoringPage from '../pages/user/AiMonitoringPage';

export default function AppRoutes({
  facilities,
  bookings,
  vehicles,
  onCreateBooking,
  onCancelBooking,
  onAddVehicle,
  onUpdateVehicle,
  onDeleteVehicle,
}) {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route path="/user" element={<UserLayout />}>
        <Route index element={<Navigate to="/user/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage bookings={bookings} vehicles={vehicles} />} />
        <Route path="find-parking" element={<FindParkingPage facilities={facilities} />} />
        <Route
          path="facilities/:id"
          element={
            <FacilityDetailsPage
              facilities={facilities}
              vehicles={vehicles}
              onCreateBooking={onCreateBooking}
            />
          }
        />
        <Route path="booking-confirmation/:bookingId" element={<BookingConfirmationPage bookings={bookings} />} />
        <Route path="bookings" element={<MyBookingsPage bookings={bookings} onCancelBooking={onCancelBooking} />} />
        <Route
          path="vehicles"
          element={
            <VehicleManagementPage
              vehicles={vehicles}
              onAddVehicle={onAddVehicle}
              onUpdateVehicle={onUpdateVehicle}
              onDeleteVehicle={onDeleteVehicle}
            />
          }
        />
        <Route path="ai-monitor" element={<AiMonitoringPage facilities={facilities} />} />
      </Route>

      {/* Owner module placeholder for next phase */}
      <Route path="/owner/*" element={<OwnerLayout />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
