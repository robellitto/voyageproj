'use client';

import { CalendarDays } from 'lucide-react';
import { useHotello } from '@/hooks/useHotello';
import { bookingMatchesQuery } from '@/handlers/hotello-data';
import { BookingTable } from '../shared/BookingTable';

export function BookingsPage() {
  const {
    view,
    bookings,
    arrivals,
    departures,
    mode,
    setMode,
    query,
    startNewBooking,
  } = useHotello();

  const title =
    view === 'Reservations'
      ? 'Manage bookings and upcoming stays.'
      : view === 'Payments'
        ? 'Review payment status for each reservation.'
        : view === 'Guests'
          ? 'Look up guests and their stays.'
          : 'Manage guest arrivals and departures.';

  const rows =
    view === 'Payments' || mode === 'All reservations'
      ? bookings
      : mode === 'Arrivals'
        ? arrivals
        : departures;

  const visibleBookings = rows.filter((booking) =>
    bookingMatchesQuery(booking, query),
  );

  return (
    <>
      <div className="page-title">
        <div>
          <h1>{view}</h1>
          <p>{title}</p>
        </div>
        {view === 'Reservations' && (
          <button
            className="primary"
            onClick={() => startNewBooking()}
            type="button"
          >
            <CalendarDays size={19} /> New Reservation
          </button>
        )}
      </div>

      {view !== 'Payments' && view !== 'Guests' && (
        <div className="filters mb-5">
          {['All reservations', 'Arrivals', 'Departures'].map((item) => (
            <button
              key={item}
              className="pill"
              aria-pressed={mode === item}
              onClick={() => setMode(item)}
              type="button"
            >
              {item}
            </button>
          ))}
        </div>
      )}

      <BookingTable
        items={visibleBookings}
        payments={view === 'Payments'}
      />
    </>
  );
}
