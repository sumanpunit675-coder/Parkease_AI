import React from 'react';
import { Link } from 'react-router-dom';
import {
  ParkingSquare,
  Search,
  MapPin,
  QrCode,
  Camera,
  ShieldCheck,
  Clock,
  ArrowRight,
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div>
      <header className="landing-nav">
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: '1.2rem', color: 'var(--text)' }}>
          <ParkingSquare size={26} color="var(--primary)" />
          ParkEase AI
        </Link>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Link to="/user/find-parking" className="btn btn-outline btn-sm">Find Parking</Link>
          <Link to="/login" className="btn btn-outline btn-sm">Login</Link>
          <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
        </div>
      </header>

      <section className="hero">
        <div className="hero-inner">
          <div>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', marginBottom: 14 }}>
              AI-Powered Smart Parking
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)', lineHeight: 1.15, fontWeight: 800, marginBottom: 16 }}>
              Find, Book & Park in Seconds with ParkEase AI
            </h1>
            <p style={{ fontSize: '1.05rem', color: '#dbeafe', marginBottom: 28, maxWidth: 540 }}>
              Real-time parking availability, interactive slot selection, digital QR passes,
              and AI vehicle detection insights — built for effortless city driving.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/user/find-parking" className="btn" style={{ background: '#fff', color: 'var(--primary-dark)' }}>
                Find Parking <ArrowRight size={17} />
              </Link>
              <Link to="/user/dashboard" className="btn" style={{ background: 'rgba(255,255,255,0.14)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)' }}>
                Open Driver Dashboard
              </Link>
            </div>
          </div>

          <div className="card" style={{ color: 'var(--text)', padding: 24 }}>
            <h3 style={{ marginBottom: 12, fontSize: '1.05rem' }}>Live Demo Snapshot</h3>
            <div className="grid grid-2" style={{ gap: 12 }}>
              <div style={{ background: 'var(--success-soft)', padding: 14, borderRadius: 10 }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--success)', fontWeight: 600 }}>Available Slots</div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--success)' }}>34</div>
              </div>
              <div style={{ background: 'var(--primary-soft)', padding: 14, borderRadius: 10 }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>Nearby Hubs</div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary)' }}>4</div>
              </div>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 14 }}>
              Sector 62 • Sector 18 • Indirapuram • Sector 125
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 style={{ fontSize: '1.65rem', fontWeight: 800, marginBottom: 8, textAlign: 'center' }}>How It Works</h2>
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: 32 }}>
          Three simple steps from searching to parked.
        </p>
        <div className="grid grid-3">
          {[
            { icon: Search, title: '1. Search & Compare', desc: 'Filter nearby lots by price, vehicle type, distance, and live slot count.' },
            { icon: MapPin, title: '2. Pick Your Exact Slot', desc: 'Explore interactive floor layouts and reserve an available parking bay.' },
            { icon: QrCode, title: '3. Show Digital Pass', desc: 'Receive an instant booking ID and QR-style pass for smooth entry.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card">
              <div style={{ width: 42, height: 42, borderRadius: 10, background: 'var(--primary-soft)', color: 'var(--primary)', display: 'grid', placeItems: 'center', marginBottom: 14 }}>
                <Icon size={21} />
              </div>
              <h3 style={{ marginBottom: 6, fontSize: '1.05rem' }}>{title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <h2 style={{ fontSize: '1.65rem', fontWeight: 800, marginBottom: 24, textAlign: 'center' }}>Features & Benefits</h2>
        <div className="grid grid-3">
          {[
            { icon: Camera, title: 'AI Occupancy Monitoring', desc: 'Live-style camera detection feed estimating available vs occupied bays.' },
            { icon: ShieldCheck, title: 'Vehicle Garage Management', desc: 'Save multiple cars or bikes and pick them quickly during checkout.' },
            { icon: Clock, title: 'Instant Booking Control', desc: 'Track upcoming, active, and completed bookings with easy cancellation.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card">
              <Icon size={22} color="var(--primary)" style={{ marginBottom: 10 }} />
              <h3 style={{ marginBottom: 6, fontSize: '1.02rem' }}>{title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
