import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Brand, Icon, dateAt, dateLabel, initials, makeBookings, makeRooms, roomTypes, statusIcon, statuses, tone } from './hotello'
import type { Booking, Room, Status } from './hotello'

const navigation = [
  ['Dashboard', 'home'], ['Rooms', 'bed'], ['Reservations', 'calendar'], ['Check-in / Check-out', 'login'], ['Housekeeping', 'broom'],
  ['Maintenance', 'tool'], ['Guests', 'users'], ['Payments', 'card'], ['Reports', 'chart'], ['Settings', 'settings'],
] as const
type View = typeof navigation[number][0]
type Filter = Status | 'All Rooms'
type Overlay = 'menu' | 'notifications' | 'profile' | 'room' | 'new' | 'add' | 'booking' | null
const roomPhoto = `${import.meta.env.BASE_URL}hotello-room.webp`
const profilePhoto = `${import.meta.env.BASE_URL}hotello-profile.webp`
const palette = ['#00ad88', '#075471', '#ff7600', '#8950d6', '#f2576f']

function Photo({ portrait = false }: { portrait?: boolean }) {
  const [failed, setFailed] = useState(false)
  return <span className={`photo ${portrait ? 'portrait' : ''}`}>{failed ? (portrait ? 'SL' : <Icon name="bed" size={30}/>) : <img src={portrait ? profilePhoto : roomPhoto} alt={portrait ? '' : 'Warm hotel room with a king bed'} onError={() => setFailed(true)}/>}</span>
}

function Badge({ label, dot = false }: { label: string; dot?: boolean }) {
  const color = statuses.includes(label as Status) ? tone[label as Status] : ['Confirmed', 'Checked In', 'Paid'].includes(label) ? 'mint' : label === 'Checked Out' ? 'blue' : 'peach'
  return <span className={`badge ${color}`}>{dot && <i/>}{label}</span>
}

function Modal({ kind, title, onClose, children }: { kind: string; title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = ref.current
    const focused = document.activeElement
    el?.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
      el?.close()
      if (focused instanceof HTMLElement && focused.isConnected) focused.focus()
    }
  }, [])
  return <dialog ref={ref} className={`dialog dialog-${kind}`} aria-label={title} onCancel={e => { e.preventDefault(); onClose() }} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
    <div className="dialog-inner">
      <button className="icon-button dialog-close" onClick={onClose} aria-label="Close dialog"><Icon name="close"/></button>
      {children}
    </div>
  </dialog>
}

export default function App() {
  const [view, setView] = useState<View>('Dashboard')
  const [rooms, setRooms] = useState(makeRooms)
  const [bookings, setBookings] = useState(makeBookings)
  const [filter, setFilter] = useState<Filter>('All Rooms')
  const [floor, setFloor] = useState('all')
  const [list, setList] = useState(false)
  const [query, setQuery] = useState('')
  const [overlay, setOverlay] = useState<Overlay>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const [bookingId, setBookingId] = useState<number | null>(null)
  const [detailTab, setDetailTab] = useState('Overview')
  const [mode, setMode] = useState('All reservations')
  const [read, setRead] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [staff, setStaff] = useState('Sarah')
  const [history, setHistory] = useState<Record<number, string[]>>({})
  const today = dateAt()
  const totals = Object.fromEntries(statuses.map(s => [s, rooms.filter(r => r.status === s).length])) as Record<Status, number>
  const arrivals = bookings.filter(b => b.inDate >= today && (b.status === 'Confirmed' || b.status === 'Expected')).sort((a, b) => a.inDate.localeCompare(b.inDate))
  const departures = bookings.filter(b => b.status === 'Checked In').sort((a, b) => a.outDate.localeCompare(b.outDate))
  const todayArrivals = arrivals.filter(b => b.inDate === today)
  const todayDepartures = departures.filter(b => b.outDate <= today)
  const room = rooms.find(r => r.id === selected)
  const activeBooking = bookings.find(b => b.room === selected && b.status === 'Checked In')
  const selectedBooking = bookings.find(b => b.id === bookingId)
  const q = query.trim().toLowerCase()
  const matchesRoom = (r: Room) => `${r.id} ${r.type} ${r.status}`.toLowerCase().includes(q)
  const matchesBooking = (b: Booking) => `${b.name} ${b.room} ${b.status}`.toLowerCase().includes(q)
  const occupancy = Math.round(totals.Occupied / rooms.length * 100)
  useEffect(() => { document.title = 'Hotello — Front Desk' }, [])
  let angle = 0
  const chart = statuses.map((status, i) => {
    const start = angle
    angle += totals[status] / rooms.length * 100
    return `${palette[i]} ${start}% ${angle}%`
  }).join(', ')
  const close = () => { setOverlay(null); setError('') }
  const go = (next: View, nextMode = 'All reservations') => {
    setView(next); setQuery(''); setFilter('All Rooms'); setFloor('all'); setMode(nextMode); close()
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
  const openRoom = (id: number) => { setSelected(id); setDetailTab('Overview'); setOverlay('room') }
  const openBooking = (id: number) => { setBookingId(id); setOverlay('booking') }
  const newBooking = (id?: number) => { setSelected(id ?? null); setError(''); setOverlay('new') }
  const log = (id: number, text: string) => setHistory(prev => ({ ...prev, [id]: [`${dateLabel(today)} · ${text}`, ...(prev[id] || [])] }))
  const changeRoom = (id: number, status: Status) => {
    setRooms(prev => prev.map(r => r.id === id ? { ...r, status } : r))
    log(id, `Marked ${status.toLowerCase()}`)
  }
  const transition = (b: Booking, next: 'Checked In' | 'Checked Out') => {
    if (next === 'Checked In' && (rooms.find(r => r.id === b.room)?.status !== 'Available' || b.inDate > today || b.outDate <= today)) {
      setError('Check-in is available during the booked dates when the room is marked Available.'); return
    }
    setBookings(prev => prev.map(item => item.id === b.id ? { ...item, status: next } : item))
    changeRoom(b.room, next === 'Checked In' ? 'Occupied' : 'Dirty')
    setMessage(`${b.name} ${next.toLowerCase()}.`); close()
  }
  const saveBooking = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name')).trim(), id = Number(data.get('room')), inDate = String(data.get('in')), outDate = String(data.get('out'))
    if (!name || outDate <= inDate) { setError('Enter a guest name and a check-out date after check-in.'); return }
    if (bookings.some(b => b.room === id && b.status !== 'Checked Out' && b.inDate < outDate && b.outDate > inDate)) { setError('That room is already reserved for these dates.'); return }
    const time = new Date(`${inDate}T${data.get('time')}`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    setBookings(prev => [...prev, { id: Date.now(), name, room: id, inDate, outDate, time, status: 'Confirmed', payment: false }])
    log(id, `Reservation made for ${name}`)
    setMessage(`Reservation created for ${name}.`); close()
  }
  const saveRoom = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget), id = Number(data.get('number')), type = String(data.get('type'))
    if (rooms.some(r => r.id === id)) { setError('That room number already exists.'); return }
    const added: Room = { id, type, status: 'Available' }
    setRooms(prev => [...prev, added].sort((a, b) => a.id - b.id))
    setMessage(`Room ${id} was added.`); close()
  }

  const nav = <nav className="side-nav" aria-label="Main navigation">{navigation.map(([label, icon]) => <button key={label} onClick={() => go(label)} aria-current={view === label ? 'page' : undefined}><Icon name={icon}/><span>{label}</span></button>)}</nav>
  const welcome = <div className="welcome"><span className="welcome-bell"><Icon name="bell" size={18}/></span><div>Welcome back,<br/>{staff}!<small><i/> Front Desk</small></div><svg viewBox="0 0 200 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70C52 68 57 24 111 24c40 0 52-4 89-24v70Z" fill="#ffdabc"/><path d="M62 70C116 65 119 32 157 21c18-5 28-7 43-21v70Z" fill="#ffad6a"/></svg></div>
  const link = (label: string, fn: () => void) => <button className="text-link" onClick={fn}>{label}<Icon name="arrow" size={17}/></button>
  const roomTiles = (compact = false) => <div className={compact ? 'room-mini mobile-room-mini' : 'room-map'}>
    {rooms.slice(0, compact ? 4 : 10).map(r => <button className={`${tone[r.status]} ${compact ? 'mini-tile' : 'map-tile'}`} key={r.id} aria-label={`Room ${r.id}, ${r.status}`} onClick={() => openRoom(r.id)}>
      {compact ? <Icon name={statusIcon[r.status]} size={22}/> : <i/>}<span><strong>{r.id}</strong>{compact && <small>{r.status}</small>}</span>{compact && <Icon name="chevron" size={17}/>}
    </button>)}
  </div>
  function queue(title: string, icon: string, items: Booking[], isArrival: boolean) {
    return <section className="panel queue"><div className="section-head"><h2><Icon name={icon}/>{title}</h2>{link('View All', () => go('Check-in / Check-out', isArrival ? 'Arrivals' : 'Departures'))}</div>
      {items.length ? <div className="queue-list">{items.slice(0, 3).map(b => <button className="queue-row" key={b.id} onClick={() => openBooking(b.id)}><span className="initial">{initials(b.name)}</span><span className="guest-name"><strong>{b.name}</strong><small>Room {b.room} <span className="queue-type">· {rooms.find(r => r.id === b.room)?.type}</span><span className="inline-time"> · {b.time}</span></small></span><span className="queue-time">{b.time}</span><Badge label={isArrival ? b.status : 'Pending'}/></button>)}</div> : <p className="empty-inline">No {isArrival ? 'arrivals' : 'departures'} scheduled today.</p>}
    </section>
  }
  const dashboard = <>
    <div className="dashboard-top">
      <section className="hero">
        <div className="hero-photo"><Photo/></div>
        <svg className="hero-wave" viewBox="0 0 600 320" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="heroTint" x2="1" y2="1"><stop stopColor="#fff7ef"/><stop offset="1" stopColor="#f5dac6"/></linearGradient></defs><path fill="url(#heroTint)" d="M0 0h444c1 74-62 104-78 169-19 82 16 134 64 151H0Z"/><path fill="#ffd9b9" fillOpacity=".39" d="M0 45C55-27 95-3 175 15 216 23 238 13 288 0c-30 41-53 13-78 42-28 34-62 27-103 14C59 42 34 36 0 60Z"/></svg>
        <div className="hero-content"><span className="front-badge">Front Desk</span><h1>Make a Reservation</h1><p>Book a new stay, manage existing reservations, or check in guests.</p><button className="primary hero-button" onClick={() => newBooking()}><Icon name="calendar"/><span>New Reservation</span><Icon name="arrow" size={19}/></button></div>
      </section>
      <section className="panel status-panel"><div className="section-head"><h2><Icon name="bed" size={29}/>Room Status</h2>{link('View All Rooms', () => go('Rooms'))}</div>
        <div className="status-body"><div className="status-summary"><div className="donut" style={{ background: `conic-gradient(${chart})` }} role="img" aria-label={`${rooms.length} total rooms, ${occupancy}% occupied`}><div><strong>{rooms.length}</strong><span>Rooms</span></div></div>
          <div className="legend">{statuses.map((s, i) => <button key={s} onClick={() => { go('Rooms'); setFilter(s) }}><i style={{ backgroundColor: palette[i] }}/><span>{s}</span><strong>{totals[s]}</strong></button>)}</div></div>{roomTiles()}</div>
      </section>
    </div>
    {roomTiles(true)}
    <div className="dashboard-bottom">
      {queue('Upcoming Arrivals', 'users', todayArrivals, true)}
      {queue('Upcoming Departures', 'logout', todayDepartures, false)}
      <section className="panel quick"><div className="section-head"><h2><Icon className="orange" name="bolt"/>Quick Actions</h2></div>
        <div className="quick-stack"><button className="primary" onClick={() => newBooking()}><Icon name="calendar"/><span>New Reservation</span><Icon name="arrow" size={18}/></button><button onClick={() => go('Check-in / Check-out', 'Arrivals')}><Icon name="login"/>Check In Guest</button><button onClick={() => go('Check-in / Check-out', 'Departures')}><Icon name="logout"/>Check Out Guest</button><button onClick={() => go('Rooms')}><Icon name="bed"/>View Rooms</button></div>
      </section>
    </div>
  </>

  const title = (heading: string, subtitle: string, action?: ReactNode) => <div className="page-title"><div><h1>{heading}</h1><p>{subtitle}</p></div>{action}</div>
  const scoped = rooms.filter(r => (view !== 'Housekeeping' || ['Dirty', 'Cleaning'].includes(r.status)) && (view !== 'Maintenance' || r.status === 'Out of Order') && (filter === 'All Rooms' || r.status === filter) && (floor === 'all' || Math.floor(r.id / 100) === Number(floor)) && matchesRoom(r))
  const roomsPage = <>
    {title(view, view === 'Rooms' ? 'Manage and monitor all hotel rooms.' : view === 'Housekeeping' ? 'See rooms that are dirty or being cleaned.' : 'Monitor rooms that are out of order.', view === 'Rooms' && <button className="primary" onClick={() => setOverlay('add')}><Icon name="plus" size={19}/>Add Room</button>)}
    {view === 'Rooms' && <div className="room-stats">{(['Available', 'Occupied', 'Dirty', 'Out of Order'] as Status[]).map(s => <button className={`stat ${tone[s]}`} key={s} aria-pressed={filter === s} onClick={() => setFilter(filter === s ? 'All Rooms' : s)}><span className="stat-icon"><Icon name={statusIcon[s]} size={29}/></span><span><strong>{totals[s]}</strong><small>{s === 'Out of Order' ? 'Maintenance' : s}</small></span></button>)}</div>}
    <div className="panel room-toolbar">
      {view === 'Rooms' && <div className="filters" aria-label="Filter by room status">{(['All Rooms', ...statuses] as Filter[]).map(s => <button className="pill" key={s} aria-pressed={filter === s} onClick={() => setFilter(s)}>{s === 'Out of Order' ? 'Maintenance' : s}</button>)}</div>}
      <div className="room-controls"><label>Floor <select value={floor} onChange={e => setFloor(e.target.value)}><option value="all">All Floors</option>{[...new Set(rooms.map(r => Math.floor(r.id / 100)))].map(n => <option key={n} value={n}>Floor {n}</option>)}</select></label><div className="layout-toggle"><button className="icon-button" aria-label="Grid view" aria-pressed={!list} onClick={() => setList(false)}><Icon name="grid" size={17}/></button><button className="icon-button" aria-label="List view" aria-pressed={list} onClick={() => setList(true)}><Icon name="list" size={17}/></button></div></div>
    </div>
    {scoped.length ? <div className={`room-cards ${list ? 'list-mode' : ''}`}>{scoped.map(r => <button className={`panel room-card ${tone[r.status]}`} key={r.id} aria-label={`View details for room ${r.id}`} onClick={() => openRoom(r.id)}><span className="room-card-info"><strong>{r.id}</strong><Badge dot label={r.status}/><small>{r.type}</small></span><Photo/><span className="room-card-link">View Details <Icon name="arrow" size={16}/></span></button>)}</div> : <div className="panel empty">No rooms match these filters.</div>}
  </>

  const table = (items: Booking[], payments = false) => <div className="panel booking-list">{items.length ? items.map(b => <button className="booking-row" key={b.id} onClick={() => openBooking(b.id)}><span className="initial">{initials(b.name)}</span><span className="guest-name"><strong>{b.name}</strong><small>Room {b.room} · {dateLabel(b.inDate)}</small></span><span className="booking-dates">{dateLabel(b.inDate)} → {dateLabel(b.outDate)}</span><Badge label={payments ? b.payment ? 'Paid' : 'Pending' : b.status}/><Icon name="chevron" size={17}/></button>) : <p className="empty">No matching reservations.</p>}</div>
  const bookingPage = <>
    {title(view, view === 'Reservations' ? 'Manage bookings and upcoming stays.' : view === 'Payments' ? 'Review payment status for each reservation.' : 'Manage guest arrivals and departures.', view === 'Reservations' && <button className="primary" onClick={() => newBooking()}><Icon name="calendar"/>New Reservation</button>)}
    {view !== 'Payments' && <div className="filters mb-5">{['All reservations', 'Arrivals', 'Departures'].map(s => <button key={s} className="pill" aria-pressed={mode === s} onClick={() => setMode(s)}>{s}</button>)}</div>}
    {table((view === 'Payments' || mode === 'All reservations' ? bookings : mode === 'Arrivals' ? arrivals : departures).filter(matchesBooking), view === 'Payments')}
  </>

  return <div className="app-shell">
    <aside className="sidebar"><button className="brand-button" onClick={() => go('Dashboard')} aria-label="Hotello dashboard"><Brand/></button>{nav}{welcome}</aside>
    <main className="workspace">
      <header className="topbar">
        <div className="mobile-brand"><button className="icon-button" onClick={() => setOverlay('menu')} aria-label="Open navigation"><Icon name="menu"/></button><button className="brand-button" onClick={() => go('Dashboard')} aria-label="Hotello dashboard"><Brand/></button></div>
        {view !== 'Reports' && view !== 'Settings' && <div className={`search-wrap ${view === 'Dashboard' ? 'dashboard-search' : ''}`}><div className="search"><Icon name="search" size={23}/><input value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => { if (e.key === 'Escape') setQuery('') }} placeholder={['Rooms', 'Housekeeping', 'Maintenance'].includes(view) ? 'Search rooms...' : 'Search guests, rooms, or reservations...'} aria-label="Search"/>{query && <button className="icon-button" onClick={() => setQuery('')} aria-label="Clear search"><Icon name="close" size={17}/></button>}</div>
          {q && view === 'Dashboard' && <div className="panel search-results">{rooms.filter(matchesRoom).slice(0, 4).map(r => <button key={r.id} onClick={() => { setQuery(''); openRoom(r.id) }}><Icon name="bed"/> Room {r.id} · {r.type}</button>)}{bookings.filter(matchesBooking).slice(0, 4).map(b => <button key={b.id} onClick={() => { setQuery(''); openBooking(b.id) }}><Icon name="users"/> {b.name} · Room {b.room}</button>)}{!rooms.some(matchesRoom) && !bookings.some(matchesBooking) && <p className="empty-inline">No matches found.</p>}</div>}
        </div>}
        <div className="header-actions"><button className="icon-button notification" aria-label={read ? 'Notifications' : 'Notifications, 3 unread'} onClick={() => setOverlay('notifications')}><Icon name="bell" size={27}/>{!read && <span>3</span>}</button><span className="header-divider"/><button className="profile-button" onClick={() => setOverlay('profile')} aria-label="Front desk profile"><Photo portrait/><Icon name="down" size={18}/></button></div>
      </header>
      {view === 'Dashboard' ? dashboard : ['Rooms', 'Housekeeping', 'Maintenance'].includes(view) ? roomsPage : ['Reservations', 'Check-in / Check-out', 'Payments'].includes(view) ? bookingPage : view === 'Guests' ? <>{title('Guests', 'Look up guests and their stays.')}{table(bookings.filter(matchesBooking))}</> : view === 'Reports' ? <>{title('Reports', 'A live snapshot of your front desk activity.') }<div className="room-stats">{[['Rooms', rooms.length], ['Occupancy', `${occupancy}%`], ['Arrivals today', todayArrivals.length], ['Departures today', todayDepartures.length]].map(([label, value]) => <div className="stat blue" key={label}><span><strong>{value}</strong><small>{label}</small></span></div>)}</div></> : <>{title('Settings', 'Customize this front desk preview.')}<section className="panel settings-panel"><label>Front desk name<input value={staff} onChange={e => setStaff(e.target.value)} maxLength={30}/></label><p>Hotello uses sample data. Changes apply only to this session and reset when you refresh.</p></section></>}
    </main>
    <nav className="bottom-nav" aria-label="Mobile navigation">{navigation.slice(0, 3).map(([text, icon]) => <button key={text} aria-current={view === text ? 'page' : undefined} onClick={() => go(text)}><Icon name={icon}/>{text}</button>)}<button onClick={() => setOverlay('menu')} aria-label="More navigation options"><Icon name="more"/>More</button></nav>
    {message && <div className="toast" role="status"><Icon name="check"/>{message}<button className="icon-button" aria-label="Dismiss message" onClick={() => setMessage('')}><Icon name="close" size={17}/></button></div>}
    {overlay && <Modal key={overlay} kind={overlay} title={overlay === 'room' && room ? `Room ${room.id}` : ({ menu: 'Navigation', notifications: 'Notifications', profile: 'Front desk profile', new: 'New Reservation', add: 'Add Room', booking: 'Reservation details', room: 'Room details' })[overlay]} onClose={close}>
      {overlay === 'menu' && <><Brand/>{nav}{welcome}</>}
      {overlay === 'notifications' && <div className="dialog-content"><h2>Notifications</h2><div className="notice"><Icon name="calendar"/><span><b>Today’s arrivals</b><br/>{todayArrivals.length} guests are due to check in.</span></div><div className="notice"><Icon name="logout"/><span><b>Today’s departures</b><br/>{todayDepartures.length} guests are due to check out.</span></div><div className="notice"><Icon name="broom"/><span><b>Housekeeping</b><br/>{totals.Dirty} rooms are awaiting cleaning.</span></div><button className="primary mt-4" onClick={() => { setRead(true); close() }}>{read ? 'Done' : 'Mark all as read'}</button></div>}
      {overlay === 'profile' && <div className="dialog-content"><h2>Front desk profile</h2><div className="notice"><Photo portrait/><span><b>{staff}</b><br/>Front Desk</span></div><button className="pill mt-4" onClick={() => go('Settings')}>Open settings <Icon name="arrow" size={17}/></button></div>}
      {overlay === 'new' && <form className="dialog-content form" onSubmit={saveBooking}><h2>New Reservation</h2><p>Enter the guest and stay details below.</p><label>Guest name<input name="name" required autoComplete="name" placeholder="Full name"/></label><label>Room<select name="room" defaultValue={selected ?? ''} required><option value="" disabled>Select a room</option>{rooms.filter(r => r.status === 'Available').map(r => <option key={r.id} value={r.id}>{r.id} · {r.type}</option>)}</select></label><div className="form-columns"><label>Check-in<input name="in" type="date" min={today} defaultValue={today} required/></label><label>Check-out<input name="out" type="date" min={dateAt(1)} defaultValue={dateAt(1)} required/></label></div><label>Arrival time<input name="time" type="time" defaultValue="14:00" required/></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="primary" type="submit"><Icon name="calendar"/>Create Reservation</button></form>}
      {overlay === 'add' && <form className="dialog-content form" onSubmit={saveRoom}><h2>Add Room</h2><label>Room number<input name="number" type="number" min="100" max="9999" step="1" required placeholder="e.g. 401"/></label><label>Room type<select name="type">{roomTypes.map(t => <option key={t}>{t}</option>)}</select></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="primary" type="submit"><Icon name="plus"/>Add Room</button></form>}
      {overlay === 'room' && room && <>
        <div className="room-cover"><Photo/><div><h2>Room {room.id}</h2><p>{room.type}</p><Badge label={room.status} dot/></div></div>
        <div className="detail-tabs" aria-label="Room details">{[['Overview', 'home'], ['Guest', 'users'], ['Reservation', 'calendar'], ['History', 'clock']].map(([label, icon]) => <button key={label} aria-pressed={detailTab === label} onClick={() => setDetailTab(label)}><Icon name={icon} size={17}/>{label}</button>)}</div>
        <div className="dialog-content detail-content">
          {detailTab === 'Overview' && <div className="detail-grid">{[['bed', 'Room Type', room.type], ['calendar', 'Check-In', dateLabel(activeBooking?.inDate)], ['users', 'Capacity', room.type === 'Suite' ? '4 Guests' : room.type === 'Single Room' ? '1 Guest' : '2 Guests'], ['calendar', 'Check-Out', dateLabel(activeBooking?.outDate)], ['layers', 'Floor', `Floor ${Math.floor(room.id / 100)}`], ['card', 'Payment Status', activeBooking ? (activeBooking.payment ? <Badge label="Paid"/> : <Badge label="Pending"/>) : '—']].map(([icon, label, value]) => <div key={String(label)}><Icon name={String(icon)}/><span><small>{label}</small>{value}</span></div>)}</div>}
          {detailTab === 'Overview' && activeBooking && <div className="notice guest-notice"><span className="initial">{initials(activeBooking.name)}</span><span><b>{activeBooking.name}</b><br/>Guest</span>{link('View Profile', () => setDetailTab('Guest'))}</div>}
          {detailTab === 'Guest' && (activeBooking ? <div className="notice"><span className="initial">{initials(activeBooking.name)}</span><span><b>{activeBooking.name}</b><br/>Current guest</span></div> : <p className="empty-inline">No guest is currently assigned to this room.</p>)}
          {detailTab === 'Reservation' && table(bookings.filter(b => b.room === room.id))}
          {detailTab === 'History' && (history[room.id]?.length ? history[room.id].map((event, i) => <div className="notice" key={i}><Icon name="clock"/>{event}</div>) : <p className="empty-inline">No room activity recorded in this session.</p>)}
          {detailTab === 'Overview' && <div className="detail-actions">
            {activeBooking && <><button className="primary" onClick={() => {
              const next = dateAt(1, new Date(`${activeBooking.outDate}T12:00:00`))
              if (bookings.some(b => b.id !== activeBooking.id && b.room === room.id && b.status !== 'Checked Out' && b.inDate < next && b.outDate > activeBooking.outDate)) { setError('This room is booked for the next night.'); return }
              setBookings(prev => prev.map(b => b.id === activeBooking.id ? { ...b, outDate: next } : b)); log(room.id, 'Stay extended by one night'); setMessage('Stay extended by one night.'); setError('')
            }}><Icon name="arrow" size={18}/>Extend Stay</button><button className="pill" onClick={() => transition(activeBooking, 'Checked Out')}><Icon name="logout" size={18}/>Check Out</button></>}
            {room.status === 'Available' && <button className="primary" onClick={() => newBooking(room.id)}><Icon name="calendar" size={18}/>New Reservation</button>}
            {room.status !== 'Occupied' && <label className="status-field">Room status<select value={room.status} onChange={e => changeRoom(room.id, e.target.value as Status)}>{statuses.filter(s => s !== 'Occupied').map(s => <option key={s}>{s}</option>)}</select></label>}
          </div>}
          {error && <p className="form-error" role="alert">{error}</p>}
        </div>
      </>}
      {overlay === 'booking' && selectedBooking && <div className="dialog-content form"><h2>{selectedBooking.name}</h2><p>Reservation · Room {selectedBooking.room}</p><div className="detail-grid"><div><Icon name="calendar"/><span><small>Check-in</small>{dateLabel(selectedBooking.inDate)}</span></div><div><Icon name="calendar"/><span><small>Check-out</small>{dateLabel(selectedBooking.outDate)}</span></div><div><Icon name="clock"/><span><small>Arrival time</small>{selectedBooking.time}</span></div><div><Icon name="card"/><span><small>Payment</small><Badge label={selectedBooking.payment ? 'Paid' : 'Pending'}/></span></div></div><div><Badge label={selectedBooking.status}/></div>{error && <p className="form-error" role="alert">{error}</p>}<div className="detail-actions">{['Expected', 'Confirmed'].includes(selectedBooking.status) && <button className="primary" onClick={() => transition(selectedBooking, 'Checked In')}><Icon name="login"/>Check In Guest</button>}{selectedBooking.status === 'Checked In' && <button className="primary" onClick={() => transition(selectedBooking, 'Checked Out')}><Icon name="logout"/>Check Out Guest</button>}{!selectedBooking.payment && <button className="pill" onClick={() => { setBookings(prev => prev.map(b => b.id === selectedBooking.id ? { ...b, payment: true } : b)); setMessage('Payment marked as paid in this session.') }}>Mark as Paid</button>}{link('View Room', () => { setError(''); openRoom(selectedBooking.room) })}</div></div>}
    </Modal>}
  </div>
}
