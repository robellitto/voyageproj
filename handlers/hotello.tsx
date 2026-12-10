import type { ReactNode } from 'react'

const shapes: Record<string, ReactNode> = {
  home: <><path d="m3 10 9-7 9 7M5 9v11h5v-6h4v6h5V9"/></>,
  bed: <><path d="M3 5v15m18-1v-6a3 3 0 0 0-3-3h-7v6M3 16h18"/><circle cx="7" cy="11" r="2"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 4h.01m5 0h.01m5 0h.01m-10 3h.01m5 0h.01m5 0h.01"/></>,
  login: <><path d="M9 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H9v-4M3 12h12m-5-5 5 5-5 5"/></>,
  logout: <><path d="M14 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h9v-4m-5-4h12m-5-5 5 5-5 5"/></>,
  broom: <><path d="m21 3-9 9m-3-2 5 5-4 6-2-2-2 1-4-5 7-5Zm-3 6 2 2"/></>,
  tool: <path d="M15 6a4 4 0 0 0-5 5L4 17a2.1 2.1 0 0 0 3 3l6-6a4 4 0 0 0 5-5l-2 2-3-3 2-2Z"/>,
  users: <><circle cx="9" cy="7" r="3"/><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2H2Zm15-17a3 3 0 0 1 0 6m2 5a4 4 0 0 1 3 4v2"/></>,
  card: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 15h3"/></>,
  chart: <><path d="M3 3v17h18M8 16v-5m5 5V6m5 10v-8"/></>,
  settings: <><path d="m10 3-.6 2.4-2 .9-2.2-1.2-2 2 1.2 2.2-.9 2L1 12v2l2.5.6.9 2-1.2 2.2 2 2 2.2-1.2 2 .9.6 2.5h3l.6-2.5 2-.9 2.2 1.2 2-2-1.2-2.2.9-2L22 14v-2l-2.5-.6-.9-2 1.2-2.2-2-2-2.2 1.2-2-.9L13 3Z" transform="translate(1 -1) scale(.93)"/><circle cx="12" cy="11" r="3"/></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/></>,
  bell: <><path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
  down: <path d="m6 9 6 6 6-6"/>,
  chevron: <path d="m9 6 6 6-6 6"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  bolt: <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z" fill="currentColor"/>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  plus: <path d="M12 5v14M5 12h14"/>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  list: <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>,
  more: <path d="M5 12h.01M12 12h.01M19 12h.01" strokeWidth="3"/>,
  layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  check: <path d="m4 12 5 5L20 6"/>,
}

export function Icon({ name, size = 22, className = '' }: { name: string; size?: number; className?: string }) {
  return <svg aria-hidden="true" className={`shrink-0 ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{shapes[name] || shapes.home}</svg>
}

export function Brand() {
  return <span className="brand"><svg aria-hidden="true" viewBox="0 0 65 49" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M3 46h59M7 46V24a3 3 0 0 1 2-3l11-4m25 0 11 4a3 3 0 0 1 2 3v22M21 46V7a3 3 0 0 1 3-3h17a3 3 0 0 1 3 3v39M29 46V36a4 4 0 0 1 8 0v10"/><path d="M13 29v2m0 6v2m38-10v2m0 6v2M29 14v2m8-2v2m-8 7v2m8-2v2"/></svg><span>Hotello</span></span>
}

export const statuses = ['Available', 'Occupied', 'Dirty', 'Cleaning', 'Out of Order'] as const
export type Status = typeof statuses[number]
export type Room = { id: number; type: string; status: Status }
export type Booking = { id: number; name: string; room: number; inDate: string; outDate: string; time: string; status: 'Expected' | 'Confirmed' | 'Checked In' | 'Checked Out'; payment: boolean }
export const roomTypes = ['Deluxe King', 'Standard', 'Suite', 'Double Room', 'Single Room']
export const tone: Record<Status, string> = { Available: 'mint', Occupied: 'blue', Dirty: 'peach', Cleaning: 'lilac', 'Out of Order': 'rose' }
export const statusIcon: Record<Status, string> = { Available: 'bed', Occupied: 'users', Dirty: 'broom', Cleaning: 'tool', 'Out of Order': 'tool' }
export const dateAt = (delta = 0, from = new Date()) => {
  const d = new Date(from)
  d.setDate(d.getDate() + delta)
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
export const dateLabel = (date?: string) => date ? new Date(`${date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'
export const initials = (name: string) => name.trim().split(/\s+/).slice(0, 2).map(n => n[0]).join('')

const known: [number, Status, string][] = [
  [101, 'Available', 'Deluxe King'], [102, 'Occupied', 'Deluxe King'], [103, 'Dirty', 'Standard'], [104, 'Cleaning', 'Suite'], [105, 'Available', 'Single Room'],
  [106, 'Occupied', 'Deluxe King'], [107, 'Occupied', 'Single Room'], [108, 'Out of Order', 'Suite'], [109, 'Occupied', 'Deluxe King'], [110, 'Available', 'Standard'],
  [203, 'Occupied', 'Double Room'], [204, 'Available', 'Double Room'], [301, 'Occupied', 'Suite'], [302, 'Available', 'Suite'],
]
export function makeRooms(): Room[] {
  const targets = [24, 38, 8, 3, 2]
  const pool = statuses.flatMap((s, i) => Array<Status>(targets[i] - known.filter(r => r[1] === s).length).fill(s))
  return Array.from({ length: 75 }, (_, i) => {
    const id = (Math.floor(i / 25) + 1) * 100 + i % 25 + 1
    const k = known.find(r => r[0] === id)
    return { id, status: k ? k[1] : pool.shift()!, type: k ? k[2] : roomTypes[i % roomTypes.length] }
  })
}
export function makeBookings(): Booking[] {
  return [
    { id: 1, name: 'Abebe Bekele', room: 204, inDate: dateAt(), outDate: dateAt(2), time: '2:00 PM', status: 'Expected', payment: false },
    { id: 2, name: 'Sara Mohammed', room: 105, inDate: dateAt(), outDate: dateAt(3), time: '3:00 PM', status: 'Confirmed', payment: false },
    { id: 3, name: 'Daniel Getachew', room: 302, inDate: dateAt(), outDate: dateAt(4), time: '5:00 PM', status: 'Confirmed', payment: false },
    { id: 4, name: 'Daniel Tesfaye', room: 301, inDate: dateAt(-2), outDate: dateAt(), time: '12:00 PM', status: 'Checked In', payment: true },
    { id: 5, name: 'Mekdes Kassa', room: 203, inDate: dateAt(-3), outDate: dateAt(), time: '1:00 PM', status: 'Checked In', payment: true },
    { id: 6, name: 'Hiwet Alemu', room: 107, inDate: dateAt(-1), outDate: dateAt(), time: '2:00 PM', status: 'Checked In', payment: true },
    { id: 7, name: 'Sara Mohammed', room: 102, inDate: dateAt(-1), outDate: dateAt(2), time: '11:00 AM', status: 'Checked In', payment: true },
  ]
}
