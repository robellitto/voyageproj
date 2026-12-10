'use client';

import { useMemo } from 'react';
import {
  Bell,
  BedDouble,
  Menu,
  Search,
  Users,
  X,
  ChevronDown,
} from 'lucide-react';
import { useHotello } from '@/hooks/useHotello';
import {
  bookingMatchesQuery,
  roomMatchesQuery,
} from '@/handlers/hotello-data';
import { Brand } from '../shared/Brand';
import { Photo } from '../shared/Photo';

export function TopBar() {
  const {
    view,
    query,
    setQuery,
    rooms,
    bookings,
    read,
    setOverlay,
    goToView,
    openRoom,
    openBooking,
  } = useHotello();

  const showSearch = view !== 'Reports' && view !== 'Settings';
  const showSuggestions = Boolean(query.trim()) && view === 'Dashboard';

  const roomResults = useMemo(
    () => rooms.filter((room) => roomMatchesQuery(room, query)).slice(0, 4),
    [rooms, query],
  );
  const bookingResults = useMemo(
    () =>
      bookings
        .filter((booking) => bookingMatchesQuery(booking, query))
        .slice(0, 4),
    [bookings, query],
  );

  return (
    <header className="topbar">
      <div className="mobile-brand">
        <button
          className="icon-button"
          onClick={() => setOverlay('menu')}
          aria-label="Open navigation"
          type="button"
        >
          <Menu />
        </button>
        <button
          className="brand-button"
          onClick={() => goToView('Dashboard')}
          aria-label="Hotello dashboard"
          type="button"
        >
          <Brand />
        </button>
      </div>

      {showSearch && (
        <div
          className={`search-wrap ${view === 'Dashboard' ? 'dashboard-search' : ''}`}
        >
          <div className="search">
            <Search size={23} aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') setQuery('');
              }}
              placeholder={
                ['Rooms', 'Housekeeping', 'Maintenance'].includes(view)
                  ? 'Search rooms...'
                  : 'Search guests, rooms, or reservations...'
              }
              aria-label="Search"
            />
            {query && (
              <button
                className="icon-button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                type="button"
              >
                <X size={17} />
              </button>
            )}
          </div>

          {showSuggestions && (
            <div className="panel search-results">
              {roomResults.map((room) => (
                <button
                  key={room.id}
                  onClick={() => {
                    setQuery('');
                    openRoom(room.id);
                  }}
                  type="button"
                >
                  <BedDouble size={18} /> Room {room.id} · {room.type}
                </button>
              ))}
              {bookingResults.map((booking) => (
                <button
                  key={booking.id}
                  onClick={() => {
                    setQuery('');
                    openBooking(booking.id);
                  }}
                  type="button"
                >
                  <Users size={18} /> {booking.name} · Room {booking.room}
                </button>
              ))}
              {roomResults.length === 0 && bookingResults.length === 0 && (
                <p className="empty-inline">No matches found.</p>
              )}
            </div>
          )}
        </div>
      )}

      <div className="header-actions">
        <button
          className="icon-button notification"
          aria-label={read ? 'Notifications' : 'Notifications, 3 unread'}
          onClick={() => setOverlay('notifications')}
          type="button"
        >
          <Bell size={27} />
          {!read && <span>3</span>}
        </button>
        <span className="header-divider" />
        <button
          className="profile-button"
          onClick={() => setOverlay('profile')}
          aria-label="Front desk profile"
          type="button"
        >
          <Photo portrait />
          <ChevronDown size={18} />
        </button>
      </div>
    </header>
  );
}
