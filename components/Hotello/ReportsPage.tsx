'use client';

import { useHotello } from '@/hooks/useHotello';

export function ReportsPage() {
  const { rooms, occupancy, todayArrivals, todayDepartures } = useHotello();
  const reportItems = [
    { label: 'Rooms', value: rooms.length },
    { label: 'Occupancy', value: `${occupancy}%` },
    { label: 'Arrivals today', value: todayArrivals.length },
    { label: 'Departures today', value: todayDepartures.length },
  ];

  return (
    <>
      <div className="page-title">
        <div>
          <h1>Reports</h1>
          <p>A live snapshot of your front desk activity.</p>
        </div>
      </div>
      <div className="room-stats">
        {reportItems.map((item) => (
          <div className="stat blue" key={item.label}>
            <span>
              <strong>{item.value}</strong>
              <small>{item.label}</small>
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
