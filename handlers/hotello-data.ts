export const STATUSES = [
  'Available',
  'Occupied',
  'Dirty',
  'Cleaning',
  'Out of Order',
] as const;

export type Status = (typeof STATUSES)[number];

export type Room = {
  id: number;
  type: string;
  status: Status;
};

export type BookingStatus =
  | 'Expected'
  | 'Confirmed'
  | 'Checked In'
  | 'Checked Out';

export type Booking = {
  id: number;
  name: string;
  room: number;
  inDate: string;
  outDate: string;
  time: string;
  status: BookingStatus;
  payment: boolean;
};

export const ROOM_TYPES = [
  'Deluxe King',
  'Standard',
  'Suite',
  'Double Room',
  'Single Room',
];

export const STATUS_TONE: Record<Status, string> = {
  Available: 'mint',
  Occupied: 'blue',
  Dirty: 'peach',
  Cleaning: 'lilac',
  'Out of Order': 'rose',
};

export const STATUS_ICON: Record<Status, string> = {
  Available: 'bed',
  Occupied: 'users',
  Dirty: 'broom',
  Cleaning: 'tool',
  'Out of Order': 'tool',
};

export const dateAt = (delta = 0, from = new Date()) => {
  const date = new Date(from);
  date.setDate(date.getDate() + delta);

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
};

export const dateLabel = (date?: string) => {
  if (!date) return '—';

  return new Date(`${date}T12:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

const knownRooms: [number, Status, string][] = [
  [101, 'Available', 'Deluxe King'],
  [102, 'Occupied', 'Deluxe King'],
  [103, 'Dirty', 'Standard'],
  [104, 'Cleaning', 'Suite'],
  [105, 'Available', 'Single Room'],
  [106, 'Occupied', 'Deluxe King'],
  [107, 'Occupied', 'Single Room'],
  [108, 'Out of Order', 'Suite'],
  [109, 'Occupied', 'Deluxe King'],
  [110, 'Available', 'Standard'],
  [203, 'Occupied', 'Double Room'],
  [204, 'Available', 'Double Room'],
  [301, 'Occupied', 'Suite'],
  [302, 'Available', 'Suite'],
];

export function createInitialRooms(): Room[] {
  const targetCounts = [24, 38, 8, 3, 2];
  const remainingStatuses = STATUSES.flatMap((status, index) =>
    Array<Status>(
      targetCounts[index] - knownRooms.filter((room) => room[1] === status).length,
    ).fill(status),
  );

  return Array.from({ length: 75 }, (_, index) => {
    const id = (Math.floor(index / 25) + 1) * 100 + (index % 25) + 1;
    const knownRoom = knownRooms.find((room) => room[0] === id);

    return {
      id,
      status: knownRoom ? knownRoom[1] : remainingStatuses.shift()!,
      type: knownRoom ? knownRoom[2] : ROOM_TYPES[index % ROOM_TYPES.length],
    };
  });
}

export function createInitialBookings(): Booking[] {
  return [
    {
      id: 1,
      name: 'Abebe Bekele',
      room: 204,
      inDate: dateAt(),
      outDate: dateAt(2),
      time: '2:00 PM',
      status: 'Expected',
      payment: false,
    },
    {
      id: 2,
      name: 'Sara Mohammed',
      room: 105,
      inDate: dateAt(),
      outDate: dateAt(3),
      time: '3:00 PM',
      status: 'Confirmed',
      payment: false,
    },
    {
      id: 3,
      name: 'Daniel Getachew',
      room: 302,
      inDate: dateAt(),
      outDate: dateAt(4),
      time: '5:00 PM',
      status: 'Confirmed',
      payment: false,
    },
    {
      id: 4,
      name: 'Daniel Tesfaye',
      room: 301,
      inDate: dateAt(-2),
      outDate: dateAt(),
      time: '12:00 PM',
      status: 'Checked In',
      payment: true,
    },
    {
      id: 5,
      name: 'Mekdes Kassa',
      room: 203,
      inDate: dateAt(-3),
      outDate: dateAt(),
      time: '1:00 PM',
      status: 'Checked In',
      payment: true,
    },
    {
      id: 6,
      name: 'Hiwet Alemu',
      room: 107,
      inDate: dateAt(-1),
      outDate: dateAt(),
      time: '2:00 PM',
      status: 'Checked In',
      payment: true,
    },
    {
      id: 7,
      name: 'Sara Mohammed',
      room: 102,
      inDate: dateAt(-1),
      outDate: dateAt(2),
      time: '11:00 AM',
      status: 'Checked In',
      payment: true,
    },
  ];
}

export function roomMatchesQuery(room: Room, query: string) {
  const normalizedQuery = query.trim().toLowerCase();
  return `${room.id} ${room.type} ${room.status}`
    .toLowerCase()
    .includes(normalizedQuery);
}

export function bookingMatchesQuery(booking: Booking, query: string) {
  const normalizedQuery = query.trim().toLowerCase();
  return `${booking.name} ${booking.room} ${booking.status}`
    .toLowerCase()
    .includes(normalizedQuery);
}
