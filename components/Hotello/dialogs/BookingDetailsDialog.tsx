'use client';

import {
  ArrowRight,
  CalendarDays,
  Clock3,
  CreditCard,
  LogIn,
  LogOut,
} from 'lucide-react';
import { useHotello } from '@/hooks/useHotello';
import { dateLabel } from '@/handlers/hotello-data';
import { StatusBadge } from '../shared/StatusBadge';

export function BookingDetailsDialog() {
  const {
    selectedBooking,
    error,
    transitionBooking,
    markBookingPaid,
    openRoom,
    setError,
  } = useHotello();

  if (!selectedBooking) return null;

  return (
    <div className="dialog-content form">
      <h2>{selectedBooking.name}</h2>
      <p>Reservation · Room {selectedBooking.room}</p>

      <div className="detail-grid">
        <div>
          <CalendarDays size={19} />
          <span>
            <small>Check-in</small>
            {dateLabel(selectedBooking.inDate)}
          </span>
        </div>
        <div>
          <CalendarDays size={19} />
          <span>
            <small>Check-out</small>
            {dateLabel(selectedBooking.outDate)}
          </span>
        </div>
        <div>
          <Clock3 size={19} />
          <span>
            <small>Arrival time</small>
            {selectedBooking.time}
          </span>
        </div>
        <div>
          <CreditCard size={19} />
          <span>
            <small>Payment</small>
            <StatusBadge label={selectedBooking.payment ? 'Paid' : 'Pending'} />
          </span>
        </div>
      </div>

      <div>
        <StatusBadge label={selectedBooking.status} />
      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <div className="detail-actions">
        {['Expected', 'Confirmed'].includes(selectedBooking.status) && (
          <button
            className="primary"
            onClick={() => transitionBooking(selectedBooking, 'Checked In')}
            type="button"
          >
            <LogIn size={18} /> Check In Guest
          </button>
        )}
        {selectedBooking.status === 'Checked In' && (
          <button
            className="primary"
            onClick={() => transitionBooking(selectedBooking, 'Checked Out')}
            type="button"
          >
            <LogOut size={18} /> Check Out Guest
          </button>
        )}
        {!selectedBooking.payment && (
          <button
            className="pill"
            onClick={() => markBookingPaid(selectedBooking.id)}
            type="button"
          >
            Mark as Paid
          </button>
        )}
        <button
          className="text-link"
          onClick={() => {
            setError('');
            openRoom(selectedBooking.room);
          }}
          type="button"
        >
          View Room <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
}
