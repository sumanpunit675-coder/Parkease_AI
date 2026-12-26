import React from 'react';
import { Info } from 'lucide-react';

export default function DemoNotice({ text }) {
  return (
    <div className="demo-notice">
      <Info size={16} />
      <span>{text || 'Frontend Demo Mode: Bookings, vehicles, and AI occupancy updates are stored locally in your browser.'}</span>
    </div>
  );
}
