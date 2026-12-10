'use client';

import type { LucideIcon } from 'lucide-react';
import {
  ArrowRight,
  BedDouble,
  Brush,
  CalendarDays,
  LogIn,
  LogOut,
  Users,
  Wrench,
  Zap,
} from 'lucide-react';
import { useHotello } from '@/hooks/useHotello';
import {
  initials,
  STATUS_TONE,
  type Booking,
  type Status,
} from '@/handlers/hotello-data';
import { Photo } from '../shared/Photo';
import { StatusBadge } from '../shared/StatusBadge';

const statusColors = ['#00ad88', '#075471', '#ff7600', '#8950d6', '#f2576f'];
const statusIcons: Record<Status, LucideIcon> = {
  Available: BedDouble,
  Occupied: Users,
  Dirty: Brush,
  Cleaning: Wrench,
  'Out of Order': Wrench,
};

function TextLink({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button className="text-link" onClick={onClick} type="button">
      {label}
      <ArrowRight size={17} aria-hidden="true" />
    </button>
  );
}

function RoomTiles({ compact = false }: { compact?: boolean }) {
  const { rooms, openRoom } = useHotello();

  return (
    <div className={compact ? 'room-mini mobile-room-mini' : 'room-map'}>
      {rooms.slice(0, compact ? 4 : 10).map((room) => {
        const StatusIcon = statusIcons[room.status];

        return (
          <button
            className={`${STATUS_TONE[room.status]} ${compact ? 'mini-tile' : 'map-tile'}`}
            key={room.id}
            aria-label={`Room ${room.id}, ${room.status}`}
            onClick={() => openRoom(room.id)}
            type="button"
          >
            {compact ? <StatusIcon size={22} /> : <i aria-hidden="true" />}
            <span>
              <strong>{room.id}</strong>
              {compact && <small>{room.status}</small>}
            </span>
            {compact && <ArrowRight size={17} aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}

function BookingQueue({
  title,
  items,
  isArrival,
  icon: Icon,
}: {
  title: string;
  items: Booking[];
  isArrival: boolean;
  icon: LucideIcon;
}) {
  const { rooms, openBooking, goToView } = useHotello();

  return (
    <section className="panel queue">
      <div className="section-head">
        <h2>
          <Icon size={21} aria-hidden="true" />
          {title}
        </h2>
        <TextLink
          label="View All"
          onClick={() =>
            goToView('Check-in / Check-out', isArrival ? 'Arrivals' : 'Departures')
          }
        />
      </div>

      {items.length ? (
        <div className="queue-list">
          {items.slice(0, 3).map((booking) => (
            <button
              className="queue-row"
              key={booking.id}
              onClick={() => openBooking(booking.id)}
              type="button"
            >
              <span className="initial">{initials(booking.name)}</span>
              <span className="guest-name">
                <strong>{booking.name}</strong>
                <small>
                  Room {booking.room}
                  <span className="queue-type">
                    {' '}
                    · {rooms.find((room) => room.id === booking.room)?.type}
                  </span>
                  <span className="inline-time"> · {booking.time}</span>
                </small>
              </span>
              <span className="queue-time">{booking.time}</span>
              <StatusBadge label={isArrival ? booking.status : 'Pending'} />
            </button>
          ))}
        </div>
      ) : (
        <p className="empty-inline">
          No {isArrival ? 'arrivals' : 'departures'} scheduled today.
        </p>
      )}
    </section>
  );
}

export function DashboardPage() {
  const {
    rooms,
    totals,
    todayArrivals,
    todayDepartures,
    occupancy,
    goToView,
    startNewBooking,
    setFilter,
  } = useHotello();

  const chart = (() => {
    let angle = 0;
    return Object.entries(totals)
      .map(([, count], index) => {
        const start = angle;
        angle += (count / Math.max(rooms.length, 1)) * 100;
        return `${statusColors[index]} ${start}% ${angle}%`;
      })
      .join(', ');
  })();

  return (
    <>
      <div className="dashboard-top">
        <section className="hero">
          <div className="hero-photo">
            <Photo />
          </div>
          <svg
            className="hero-wave"
            viewBox="0 0 600 320"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="heroTint" x2="1" y2="1">
                <stop stopColor="#fff7ef" />
                <stop offset="1" stopColor="#f5dac6" />
              </linearGradient>
            </defs>
            <path
              fill="url(#heroTint)"
              d="M0 0h444c1 74-62 104-78 169-19 82 16 134 64 151H0Z"
            />
            <path
              fill="#ffd9b9"
              fillOpacity=".39"
              d="M0 45C55-27 95-3 175 15 216 23 238 13 288 0c-30 41-53 13-78 42-28 34-62 27-103 14C59 42 34 36 0 60Z"
            />
          </svg>
          <div className="hero-content">
            <span className="front-badge">Front Desk</span>
            <h1>Make a Reservation</h1>
            <p>
              Book a new stay, manage existing reservations, or check in guests.
            </p>
            <button
              className="primary hero-button"
              onClick={() => startNewBooking()}
              type="button"
            >
              <CalendarDays size={19} aria-hidden="true" />
              <span>New Reservation</span>
              <ArrowRight size={19} aria-hidden="true" />
            </button>
          </div>
        </section>

        <section className="panel status-panel">
          <div className="section-head">
            <h2>
              <BedDouble size={29} aria-hidden="true" />
              Room Status
            </h2>
            <TextLink
              label="View All Rooms"
              onClick={() => goToView('Rooms')}
            />
          </div>

          <div className="status-body">
            <div className="status-summary">
              <div
                className="donut"
                style={{ background: `conic-gradient(${chart})` }}
                role="img"
                aria-label={`${rooms.length} total rooms, ${occupancy}% occupied`}
              >
                <div>
                  <strong>{rooms.length}</strong>
                  <span>Rooms</span>
                </div>
              </div>
              <div className="legend">
                {Object.entries(totals).map(([status, count], index) => (
                  <button
                    key={status}
                    onClick={() => {
                      goToView('Rooms');
                      setFilter(status as Status);
                    }}
                    type="button"
                  >
                    <i
                      style={{ backgroundColor: statusColors[index] }}
                      aria-hidden="true"
                    />
                    <span>{status}</span>
                    <strong>{count}</strong>
                  </button>
                ))}
              </div>
            </div>
            <RoomTiles />
          </div>
        </section>
      </div>

      <RoomTiles compact />

      <div className="dashboard-bottom">
        <BookingQueue
          title="Upcoming Arrivals"
          items={todayArrivals}
          isArrival
          icon={Users}
        />
        <BookingQueue
          title="Upcoming Departures"
          items={todayDepartures}
          isArrival={false}
          icon={LogOut}
        />
        <section className="panel quick">
          <div className="section-head">
            <h2>
              <Zap className="orange" size={21} aria-hidden="true" />
              Quick Actions
            </h2>
          </div>
          <div className="quick-stack">
            <button
              className="primary"
              onClick={() => startNewBooking()}
              type="button"
            >
              <CalendarDays size={18} />
              <span>New Reservation</span>
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => goToView('Check-in / Check-out', 'Arrivals')}
              type="button"
            >
              <LogIn size={18} /> Check In Guest
            </button>
            <button
              onClick={() => goToView('Check-in / Check-out', 'Departures')}
              type="button"
            >
              <LogOut size={18} /> Check Out Guest
            </button>
            <button onClick={() => goToView('Rooms')} type="button">
              <BedDouble size={18} /> View Rooms
            </button>
          </div>
        </section>
      </div>
    </>
  );
}
