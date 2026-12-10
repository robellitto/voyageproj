'use client';

import { ChevronRight } from 'lucide-react';
import { useHotello } from '@/hooks/useHotello';
import { dateLabel, initials, type Booking } from '@/handlers/hotello-data';
import { StatusBadge } from './StatusBadge';

type BookingTableProps = {
  items: Booking[];
  payments?: boolean;
};

export function BookingTable({ items, payments = false }: BookingTableProps) {
  const { openBooking } = useHotello();

  return (
    <div className="panel booking-list">
      {items.length ? (
        items.map((booking) => (
          <button
            className="booking-row"
            key={booking.id}
            onClick={() => openBooking(booking.id)}
            type="button"
          >
            <span className="initial">{initials(booking.name)}</span>
            <span className="guest-name">
              <strong>{booking.name}</strong>
              <small>
                Room {booking.room} · {dateLabel(booking.inDate)}
              </small>
            </span>
            <span className="booking-dates">
              {dateLabel(booking.inDate)} → {dateLabel(booking.outDate)}
            </span>
            <StatusBadge
              label={
                payments
                  ? booking.payment
                    ? 'Paid'
                    : 'Pending'
                  : booking.status
              }
            />
            <ChevronRight size={17} aria-hidden="true" />
          </button>
        ))
      ) : (
        <p className="empty">No matching reservations.</p>
      )}
    </div>
  );
}
