'use client';

import {
  ArrowRight,
  BedDouble,
  CalendarDays,
  Clock3,
  CreditCard,
  Layers,
  LogOut,
  Users,
} from 'lucide-react';
import { useHotello } from '@/hooks/useHotello';
import { dateLabel, initials, STATUSES, type Status } from '@/handlers/hotello-data';
import { BookingTable } from '../shared/BookingTable';
import { Photo } from '../shared/Photo';
import { StatusBadge } from '../shared/StatusBadge';

const tabs = [
  { label: 'Overview', icon: BedDouble },
  { label: 'Guest', icon: Users },
  { label: 'Reservation', icon: CalendarDays },
  { label: 'History', icon: Clock3 },
];

export function RoomDetailsDialog() {
  const {
    room,
    bookings,
    activeBooking,
    detailTab,
    setDetailTab,
    history,
    error,
    changeRoomStatus,
    transitionBooking,
    startNewBooking,
    extendBooking,
  } = useHotello();

  if (!room) return null;

  const roomBookings = bookings.filter((booking) => booking.room === room.id);
  const capacity =
    room.type === 'Suite'
      ? '4 Guests'
      : room.type === 'Single Room'
        ? '1 Guest'
        : '2 Guests';

  return (
    <>
      <div className="room-cover">
        <Photo />
        <div>
          <h2>Room {room.id}</h2>
          <p>{room.type}</p>
          <StatusBadge label={room.status} dot />
        </div>
      </div>

      <div className="detail-tabs" aria-label="Room details">
        {tabs.map(({ label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            aria-pressed={detailTab === label}
            onClick={() => setDetailTab(label)}
          >
            <Icon size={17} aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      <div className="dialog-content detail-content">
        {detailTab === 'Overview' && (
          <>
            <div className="detail-grid">
              <div>
                <BedDouble size={19} />
                <span>
                  <small>Room Type</small>
                  {room.type}
                </span>
              </div>
              <div>
                <CalendarDays size={19} />
                <span>
                  <small>Check-In</small>
                  {dateLabel(activeBooking?.inDate)}
                </span>
              </div>
              <div>
                <Users size={19} />
                <span>
                  <small>Capacity</small>
                  {capacity}
                </span>
              </div>
              <div>
                <CalendarDays size={19} />
                <span>
                  <small>Check-Out</small>
                  {dateLabel(activeBooking?.outDate)}
                </span>
              </div>
              <div>
                <Layers size={19} />
                <span>
                  <small>Floor</small>
                  Floor {Math.floor(room.id / 100)}
                </span>
              </div>
              <div>
                <CreditCard size={19} />
                <span>
                  <small>Payment Status</small>
                  {activeBooking ? (
                    <StatusBadge label={activeBooking.payment ? 'Paid' : 'Pending'} />
                  ) : (
                    '—'
                  )}
                </span>
              </div>
            </div>

            {activeBooking && (
              <div className="notice guest-notice">
                <span className="initial">{initials(activeBooking.name)}</span>
                <span>
                  <b>{activeBooking.name}</b>
                  <br />
                  Guest
                </span>
                <button
                  className="text-link"
                  onClick={() => setDetailTab('Guest')}
                  type="button"
                >
                  View Profile <ArrowRight size={17} />
                </button>
              </div>
            )}

            <div className="detail-actions">
              {activeBooking && (
                <>
                  <button
                    className="primary"
                    onClick={() => extendBooking(activeBooking)}
                    type="button"
                  >
                    <ArrowRight size={18} /> Extend Stay
                  </button>
                  <button
                    className="pill"
                    onClick={() =>
                      transitionBooking(activeBooking, 'Checked Out')
                    }
                    type="button"
                  >
                    <LogOut size={18} /> Check Out
                  </button>
                </>
              )}

              {room.status === 'Available' && (
                <button
                  className="primary"
                  onClick={() => startNewBooking(room.id)}
                  type="button"
                >
                  <CalendarDays size={18} /> New Reservation
                </button>
              )}

              {room.status !== 'Occupied' && (
                <label className="status-field">
                  Room status
                  <select
                    value={room.status}
                    onChange={(event) =>
                      changeRoomStatus(room.id, event.target.value as Status)
                    }
                  >
                    {STATUSES.filter((status) => status !== 'Occupied').map(
                      (status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ),
                    )}
                  </select>
                </label>
              )}
            </div>
          </>
        )}

        {detailTab === 'Guest' &&
          (activeBooking ? (
            <div className="notice">
              <span className="initial">{initials(activeBooking.name)}</span>
              <span>
                <b>{activeBooking.name}</b>
                <br />
                Current guest
              </span>
            </div>
          ) : (
            <p className="empty-inline">
              No guest is currently assigned to this room.
            </p>
          ))}

        {detailTab === 'Reservation' && (
          <BookingTable items={roomBookings} />
        )}

        {detailTab === 'History' &&
          (history[room.id]?.length ? (
            history[room.id].map((event, index) => (
              <div className="notice" key={`${room.id}-${index}`}>
                <Clock3 size={18} /> {event}
              </div>
            ))
          ) : (
            <p className="empty-inline">
              No room activity recorded in this session.
            </p>
          ))}

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
      </div>
    </>
  );
}
