import React from 'react';
import { NavLink, Link, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Search,
  CalendarCheck,
  Car,
  Camera,
  LogOut,
  ParkingSquare,
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/user/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/user/find-parking', label: 'Find Parking', icon: Search },
  { to: '/user/bookings', label: 'My Bookings', icon: CalendarCheck },
  { to: '/user/vehicles', label: 'My Vehicles', icon: Car },
  { to: '/user/ai-monitor', label: 'AI Monitoring', icon: Camera },
];

export default function UserLayout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link to="/" className="brand">
          <ParkingSquare size={26} color="#60a5fa" />
          <span>ParkEase AI</span>
        </Link>

        <nav>
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <Link to="/" className="nav-link">
            <LogOut size={18} />
            <span>Back to Home</span>
          </Link>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div style={{ fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            Driver Portal — Smart Parking
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Link to="/user/find-parking" className="btn btn-primary btn-sm">
              + Quick Book
            </Link>
            <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--primary-soft)', color: 'var(--primary)', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: '0.85rem' }}>
              D
            </div>
          </div>
        </header>

        <main className="content-wrap">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
