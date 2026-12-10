'use client';

import type { FormEvent } from 'react';
import { CalendarDays } from 'lucide-react';
import { useHotello } from '@/hooks/useHotello';
import { dateAt } from '@/handlers/hotello-data';

export function NewReservationForm() {
  const { rooms, selected, today, error, createBooking } = useHotello();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    createBooking({
      name: String(formData.get('name') ?? ''),
      room: Number(formData.get('room')),
      inDate: String(formData.get('in') ?? ''),
      outDate: String(formData.get('out') ?? ''),
      time: String(formData.get('time') ?? ''),
    });
  };

  return (
    <form className="dialog-content form" onSubmit={handleSubmit}>
      <h2>New Reservation</h2>
      <p>Enter the guest and stay details below.</p>

      <label>
        Guest name
        <input
          name="name"
          required
          autoComplete="name"
          placeholder="Full name"
        />
      </label>

      <label>
        Room
        <select name="room" defaultValue={selected ?? ''} required>
          <option value="" disabled>
            Select a room
          </option>
          {rooms
            .filter((room) => room.status === 'Available')
            .map((room) => (
              <option key={room.id} value={room.id}>
                {room.id} · {room.type}
              </option>
            ))}
        </select>
      </label>

      <div className="form-columns">
        <label>
          Check-in
          <input
            name="in"
            type="date"
            min={today}
            defaultValue={today}
            required
          />
        </label>
        <label>
          Check-out
          <input
            name="out"
            type="date"
            min={dateAt(1)}
            defaultValue={dateAt(1)}
            required
          />
        </label>
      </div>

      <label>
        Arrival time
        <input name="time" type="time" defaultValue="14:00" required />
      </label>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <button className="primary" type="submit">
        <CalendarDays size={18} /> Create Reservation
      </button>
    </form>
  );
}
