'use client';

import {
  createContext,
  useMemo,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react';
import {
  createInitialBookings,
  createInitialRooms,
  dateAt,
  dateLabel,
  STATUSES,
  type Booking,
  type Room,
  type Status,
} from '@/handlers/hotello-data';

export type View =
  | 'Dashboard'
  | 'Rooms'
  | 'Reservations'
  | 'Check-in / Check-out'
  | 'Housekeeping'
  | 'Maintenance'
  | 'Guests'
  | 'Payments'
  | 'Reports'
  | 'Settings';

export type Overlay =
  | 'menu'
  | 'notifications'
  | 'profile'
  | 'room'
  | 'new'
  | 'add'
  | 'booking'
  | null;

export type RoomFilter = Status | 'All Rooms';

export type HotelloContextValue = {
  view: View;
  setView: Dispatch<SetStateAction<View>>;
  rooms: Room[];
  bookings: Booking[];
  filter: RoomFilter;
  setFilter: Dispatch<SetStateAction<RoomFilter>>;
  floor: string;
  setFloor: Dispatch<SetStateAction<string>>;
  list: boolean;
  setList: Dispatch<SetStateAction<boolean>>;
  query: string;
  setQuery: Dispatch<SetStateAction<string>>;
  overlay: Overlay;
  setOverlay: Dispatch<SetStateAction<Overlay>>;
  selected: number | null;
  bookingId: number | null;
  detailTab: string;
  setDetailTab: Dispatch<SetStateAction<string>>;
  mode: string;
  setMode: Dispatch<SetStateAction<string>>;
  read: boolean;
  setRead: Dispatch<SetStateAction<boolean>>;
  message: string;
  setMessage: Dispatch<SetStateAction<string>>;
  error: string;
  setError: Dispatch<SetStateAction<string>>;
  staff: string;
  setStaff: Dispatch<SetStateAction<string>>;
  history: Record<number, string[]>;
  today: string;
  totals: Record<Status, number>;
  arrivals: Booking[];
  departures: Booking[];
  todayArrivals: Booking[];
  todayDepartures: Booking[];
  room?: Room;
  activeBooking?: Booking;
  selectedBooking?: Booking;
  occupancy: number;
  closeOverlay: () => void;
  goToView: (nextView: View, nextMode?: string) => void;
  openRoom: (id: number) => void;
  openBooking: (id: number) => void;
  startNewBooking: (roomId?: number) => void;
  logRoomActivity: (roomId: number, activity: string) => void;
  changeRoomStatus: (roomId: number, status: Status) => void;
  transitionBooking: (booking: Booking, nextStatus: 'Checked In' | 'Checked Out') => void;
  createBooking: (input: {
    name: string;
    room: number;
    inDate: string;
    outDate: string;
    time: string;
  }) => void;
  createRoom: (input: { id: number; type: string }) => void;
  markBookingPaid: (bookingId: number) => void;
  extendBooking: (booking: Booking) => void;
};

export const HotelloContext = createContext<HotelloContextValue | null>(null);

export function HotelloProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<View>('Dashboard');
  const [rooms, setRooms] = useState<Room[]>(createInitialRooms);
  const [bookings, setBookings] = useState<Booking[]>(createInitialBookings);
  const [filter, setFilter] = useState<RoomFilter>('All Rooms');
  const [floor, setFloor] = useState('all');
  const [list, setList] = useState(false);
  const [query, setQuery] = useState('');
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [bookingId, setBookingId] = useState<number | null>(null);
  const [detailTab, setDetailTab] = useState('Overview');
  const [mode, setMode] = useState('All reservations');
  const [read, setRead] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [staff, setStaff] = useState('Sarah');
  const [history, setHistory] = useState<Record<number, string[]>>({});

  const today = dateAt();
  const totals = useMemo(
    () =>
      Object.fromEntries(
        STATUSES.map((status) => [
          status,
          rooms.filter((roomItem) => roomItem.status === status).length,
        ]),
      ) as Record<Status, number>,
    [rooms],
  );

  const arrivals = useMemo(
    () =>
      bookings
        .filter(
          (booking) =>
            booking.inDate >= today &&
            (booking.status === 'Confirmed' || booking.status === 'Expected'),
        )
        .sort((a, b) => a.inDate.localeCompare(b.inDate)),
    [bookings, today],
  );

  const departures = useMemo(
    () =>
      bookings
        .filter((booking) => booking.status === 'Checked In')
        .sort((a, b) => a.outDate.localeCompare(b.outDate)),
    [bookings],
  );

  const todayArrivals = arrivals.filter((booking) => booking.inDate === today);
  const todayDepartures = departures.filter((booking) => booking.outDate <= today);
  const room = rooms.find((roomItem) => roomItem.id === selected);
  const activeBooking = bookings.find(
    (booking) => booking.room === selected && booking.status === 'Checked In',
  );
  const selectedBooking = bookings.find((booking) => booking.id === bookingId);
  const occupancy = rooms.length
    ? Math.round((totals.Occupied / rooms.length) * 100)
    : 0;

  const closeOverlay = () => {
    setOverlay(null);
    setError('');
  };

  const goToView = (nextView: View, nextMode = 'All reservations') => {
    setView(nextView);
    setQuery('');
    setFilter('All Rooms');
    setFloor('all');
    setMode(nextMode);
    closeOverlay();
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openRoom = (id: number) => {
    setSelected(id);
    setDetailTab('Overview');
    setError('');
    setOverlay('room');
  };

  const openBooking = (id: number) => {
    setBookingId(id);
    setError('');
    setOverlay('booking');
  };

  const startNewBooking = (roomId?: number) => {
    setSelected(roomId ?? null);
    setError('');
    setOverlay('new');
  };

  const logRoomActivity = (roomId: number, activity: string) => {
    setHistory((previous) => ({
      ...previous,
      [roomId]: [`${dateLabel(today)} · ${activity}`, ...(previous[roomId] || [])],
    }));
  };

  const changeRoomStatus = (roomId: number, status: Status) => {
    setRooms((previous) =>
      previous.map((roomItem) =>
        roomItem.id === roomId ? { ...roomItem, status } : roomItem,
      ),
    );
    logRoomActivity(roomId, `Marked ${status.toLowerCase()}`);
  };

  const transitionBooking = (
    booking: Booking,
    nextStatus: 'Checked In' | 'Checked Out',
  ) => {
    if (
      nextStatus === 'Checked In' &&
      (rooms.find((roomItem) => roomItem.id === booking.room)?.status !== 'Available' ||
        booking.inDate > today ||
        booking.outDate <= today)
    ) {
      setError(
        'Check-in is available during the booked dates when the room is marked Available.',
      );
      return;
    }

    setBookings((previous) =>
      previous.map((item) =>
        item.id === booking.id ? { ...item, status: nextStatus } : item,
      ),
    );
    changeRoomStatus(booking.room, nextStatus === 'Checked In' ? 'Occupied' : 'Dirty');
    setMessage(`${booking.name} ${nextStatus.toLowerCase()}.`);
    closeOverlay();
  };

  const createBooking = (input: {
    name: string;
    room: number;
    inDate: string;
    outDate: string;
    time: string;
  }) => {
    const name = input.name.trim();

    if (!name || input.outDate <= input.inDate) {
      setError('Enter a guest name and a check-out date after check-in.');
      return;
    }

    const hasConflict = bookings.some(
      (booking) =>
        booking.room === input.room &&
        booking.status !== 'Checked Out' &&
        booking.inDate < input.outDate &&
        booking.outDate > input.inDate,
    );

    if (hasConflict) {
      setError('That room is already reserved for these dates.');
      return;
    }

    const formattedTime = new Date(`${input.inDate}T${input.time}`).toLocaleTimeString(
      'en-US',
      { hour: 'numeric', minute: '2-digit' },
    );

    setBookings((previous) => [
      ...previous,
      {
        id: Date.now(),
        name,
        room: input.room,
        inDate: input.inDate,
        outDate: input.outDate,
        time: formattedTime,
        status: 'Confirmed',
        payment: false,
      },
    ]);

    logRoomActivity(input.room, `Reservation made for ${name}`);
    setMessage(`Reservation created for ${name}.`);
    closeOverlay();
  };

  const createRoom = (input: { id: number; type: string }) => {
    if (rooms.some((roomItem) => roomItem.id === input.id)) {
      setError('That room number already exists.');
      return;
    }

    setRooms((previous) =>
      [...previous, { id: input.id, type: input.type, status: 'Available' as const }].sort(
        (a, b) => a.id - b.id,
      ),
    );
    setMessage(`Room ${input.id} was added.`);
    closeOverlay();
  };

  const markBookingPaid = (targetBookingId: number) => {
    setBookings((previous) =>
      previous.map((booking) =>
        booking.id === targetBookingId ? { ...booking, payment: true } : booking,
      ),
    );
    setMessage('Payment marked as paid in this session.');
  };

  const extendBooking = (booking: Booking) => {
    const nextCheckout = dateAt(1, new Date(`${booking.outDate}T12:00:00`));
    const hasConflict = bookings.some(
      (item) =>
        item.id !== booking.id &&
        item.room === booking.room &&
        item.status !== 'Checked Out' &&
        item.inDate < nextCheckout &&
        item.outDate > booking.outDate,
    );

    if (hasConflict) {
      setError('This room is booked for the next night.');
      return;
    }

    setBookings((previous) =>
      previous.map((item) =>
        item.id === booking.id ? { ...item, outDate: nextCheckout } : item,
      ),
    );
    logRoomActivity(booking.room, 'Stay extended by one night');
    setMessage('Stay extended by one night.');
    setError('');
  };

  const value: HotelloContextValue = {
    view,
    setView,
    rooms,
    bookings,
    filter,
    setFilter,
    floor,
    setFloor,
    list,
    setList,
    query,
    setQuery,
    overlay,
    setOverlay,
    selected,
    bookingId,
    detailTab,
    setDetailTab,
    mode,
    setMode,
    read,
    setRead,
    message,
    setMessage,
    error,
    setError,
    staff,
    setStaff,
    history,
    today,
    totals,
    arrivals,
    departures,
    todayArrivals,
    todayDepartures,
    room,
    activeBooking,
    selectedBooking,
    occupancy,
    closeOverlay,
    goToView,
    openRoom,
    openBooking,
    startNewBooking,
    logRoomActivity,
    changeRoomStatus,
    transitionBooking,
    createBooking,
    createRoom,
    markBookingPaid,
    extendBooking,
  };

  return <HotelloContext.Provider value={value}>{children}</HotelloContext.Provider>;
}
