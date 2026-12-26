import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, Clock, CheckCircle2, Car, Search } from 'lucide-react';
import PageTitle from '../../components/common/PageTitle';
import DemoNotice from '../../components/common/DemoNotice';
import BookingTable from '../../components/user/BookingTable';

export default function DashboardPage({ bookings, vehicles }) {
  const total = bookings.length;
  const upcoming = bookings.filter((b) => b.status === 'upcoming' || b.status === 'active').length;
  const completed = bookings.filter((b) => b.status === 'completed').length;

  const stats = [
    { label: 'Total Bookings', value: total, icon: CalendarCheck, color: 'var(--primary)', bg: 'var(--primary-soft)' },
    { label: 'Upcoming / Active', value: upcoming, icon: Clock, color: 'var(--warning)', bg: 'var(--warning-soft)' },
    { label: 'Completed', value: completed, icon: CheckCircle2, color: 'var(--success)', bg: 'var(--success-soft)' },
    { label: 'Saved Vehicles', value: vehicles.length, icon: Car, color: 'var(--info)', bg: 'var(--info-soft)' },
  ];

  return (
    <div>
      <PageTitle
        title="Driver Dashboard"
        subtitle="Track your parking activity, upcoming passes, and saved vehicles."
        actions={
          <Link to="/user/find-parking" className="btn btn-primary">
            <Search size={16} /> Find Parking
          </Link>
        }
      />
      <DemoNotice />

      <div className="grid grid-4" style={{ marginBottom: 22 }}>
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="card" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 46, height: 46, borderRadius: 12, background: bg, color, display: 'grid', placeItems: 'center' }}>
              <Icon size={22} />
            </div>
            <div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{label}</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800 }}>{value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-3">
        <div className="card" style={{ gridColumn: 'span 2' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h3 style={{ fontSize: '1.05rem' }}>Recent Parking Activity</h3>
            <Link to="/user/bookings" style={{ color: 'var(--primary)', fontSize: '0.86rem', fontWeight: 600 }}>
              View all
            </Link>
          </div>
          <BookingTable bookings={bookings.slice(0, 5)} />
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h3 style={{ fontSize: '1.05rem' }}>Saved Vehicles</h3>
            <Link to="/user/vehicles" style={{ color: 'var(--primary)', fontSize: '0.86rem', fontWeight: 600 }}>
              Manage
            </Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {vehicles.map((v) => (
              <div key={v.id} style={{ padding: 12, borderRadius: 10, background: 'var(--surface-alt)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{v.regNumber}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{v.nickname}</div>
                </div>
                <span className="badge badge-info">{v.type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
