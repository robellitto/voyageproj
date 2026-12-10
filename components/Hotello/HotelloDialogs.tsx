'use client';

import { ArrowRight, CalendarDays, LogOut, Brush } from 'lucide-react';
import { useHotello } from '@/hooks/useHotello';
import { Brand } from './shared/Brand';
import { Photo } from './shared/Photo';
import { Modal } from './shared/Modal';
import { NavigationLinks } from './layout/NavigationLinks';
import { WelcomeCard } from './layout/WelcomeCard';
import { NewReservationForm } from './dialogs/NewReservationForm';
import { AddRoomForm } from './dialogs/AddRoomForm';
import { RoomDetailsDialog } from './dialogs/RoomDetailsDialog';
import { BookingDetailsDialog } from './dialogs/BookingDetailsDialog';

const overlayTitles = {
  menu: 'Navigation',
  notifications: 'Notifications',
  profile: 'Front desk profile',
  new: 'New Reservation',
  add: 'Add Room',
  booking: 'Reservation details',
  room: 'Room details',
} as const;

export function HotelloDialogs() {
  const {
    overlay,
    room,
    staff,
    todayArrivals,
    todayDepartures,
    totals,
    read,
    setRead,
    goToView,
    closeOverlay,
  } = useHotello();

  if (!overlay) return null;

  const title =
    overlay === 'room' && room
      ? `Room ${room.id}`
      : overlayTitles[overlay];

  return (
    <Modal kind={overlay} title={title} onClose={closeOverlay}>
      {overlay === 'menu' && (
        <div className="dialog-content">
          <Brand />
          <NavigationLinks />
          <WelcomeCard />
        </div>
      )}

      {overlay === 'notifications' && (
        <div className="dialog-content">
          <h2>Notifications</h2>
          <div className="notice">
            <CalendarDays size={20} />
            <span>
              <b>Today’s arrivals</b>
              <br />
              {todayArrivals.length} guests are due to check in.
            </span>
          </div>
          <div className="notice">
            <LogOut size={20} />
            <span>
              <b>Today’s departures</b>
              <br />
              {todayDepartures.length} guests are due to check out.
            </span>
          </div>
          <div className="notice">
            <Brush size={20} />
            <span>
              <b>Housekeeping</b>
              <br />
              {totals.Dirty} rooms are awaiting cleaning.
            </span>
          </div>
          <button
            className="primary mt-4"
            onClick={() => {
              setRead(true);
              closeOverlay();
            }}
            type="button"
          >
            {read ? 'Done' : 'Mark all as read'}
          </button>
        </div>
      )}

      {overlay === 'profile' && (
        <div className="dialog-content">
          <h2>Front desk profile</h2>
          <div className="notice">
            <Photo portrait />
            <span>
              <b>{staff}</b>
              <br />
              Front Desk
            </span>
          </div>
          <button
            className="pill mt-4"
            onClick={() => goToView('Settings')}
            type="button"
          >
            Open settings <ArrowRight size={17} />
          </button>
        </div>
      )}

      {overlay === 'new' && <NewReservationForm />}
      {overlay === 'add' && <AddRoomForm />}
      {overlay === 'room' && <RoomDetailsDialog />}
      {overlay === 'booking' && <BookingDetailsDialog />}
    </Modal>
  );
}
