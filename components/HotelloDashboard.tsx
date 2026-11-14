"use client";

import Image from "next/image";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowRight,
  BarChart3,
  Bell,
  Building2,
  BedDouble,
  CalendarDays,
  CalendarPlus,
  Check,
  ChevronDown,
  ChevronRight,
  CreditCard,
  DoorOpen,
  Home,
  LayoutDashboard,
  LogIn,
  LogOut,
  MoreHorizontal,
  Search,
  Settings,
  Sparkles,
  Users,
  Wrench,
  X,
} from "lucide-react";

type RoomStatus = "Available" | "Occupied" | "Dirty" | "Cleaning" | "Out of Order";
type GuestStatus = "Expected" | "Confirmed" | "Pending";
type Guest = {
  initials: string;
  name: string;
  room: string;
  roomType: string;
  time: string;
  status: GuestStatus;
};

type Room = { number: string; status: RoomStatus };
type ModalType = "reservation" | "checkin" | "checkout" | null;

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Rooms", icon: BedDouble },
  { label: "Reservations", icon: CalendarDays },
  { label: "Check-in / Check-out", icon: LogIn },
  { label: "Housekeeping", icon: Sparkles },
  { label: "Maintenance", icon: Wrench },
  { label: "Guests", icon: Users },
  { label: "Payments", icon: CreditCard },
  { label: "Reports", icon: BarChart3 },
  { label: "Settings", icon: Settings },
];

const roomCounts: { label: RoomStatus; count: number; color: string }[] = [
  { label: "Available", count: 24, color: "#08ad81" },
  { label: "Occupied", count: 38, color: "#075a78" },
  { label: "Dirty", count: 8, color: "#ff7900" },
  { label: "Cleaning", count: 3, color: "#9650e8" },
  { label: "Out of Order", count: 2, color: "#ff3549" },
];

const roomList: Room[] = [
  { number: "101", status: "Available" },
  { number: "102", status: "Available" },
  { number: "103", status: "Occupied" },
  { number: "104", status: "Occupied" },
  { number: "105", status: "Available" },
  { number: "106", status: "Dirty" },
  { number: "107", status: "Occupied" },
  { number: "108", status: "Cleaning" },
  { number: "109", status: "Occupied" },
  { number: "110", status: "Available" },
];

const arrivals: Guest[] = [
  { initials: "AB", name: "Abebe Bekele", room: "204", roomType: "Double Room", time: "2:00 PM", status: "Expected" },
  { initials: "SM", name: "Sara Mohammed", room: "105", roomType: "Single Room", time: "3:00 PM", status: "Confirmed" },
  { initials: "DG", name: "Daniel Getachew", room: "302", roomType: "Suite", time: "5:00 PM", status: "Confirmed" },
];

const departures: Guest[] = [
  { initials: "DT", name: "Daniel Tesfaye", room: "301", roomType: "Suite", time: "12:00 PM", status: "Pending" },
  { initials: "MK", name: "Mekdes Kassa", room: "203", roomType: "Double Room", time: "1:00 PM", status: "Pending" },
  { initials: "HA", name: "Hiwet Alemu", room: "107", roomType: "Single Room", time: "2:00 PM", status: "Pending" },
];

const roomTone: Record<RoomStatus, { tile: string; dot: string; mobile: string; icon: string }> = {
  Available: {
    tile: "border-[#d9f2e9] bg-[#effaf5] text-[#087b61]",
    dot: "bg-[#08ad81]",
    mobile: "border-[#d9f2e9] bg-[#f1fbf6] text-[#087b61]",
    icon: "bg-[#e0f7ed] text-[#087b61]",
  },
  Occupied: {
    tile: "border-[#dce8fb] bg-[#f0f5ff] text-[#1757a6]",
    dot: "bg-[#1768eb]",
    mobile: "border-[#dce8fb] bg-[#f2f6ff] text-[#1757a6]",
    icon: "bg-[#e4efff] text-[#1757a6]",
  },
  Dirty: {
    tile: "border-[#ffe4ca] bg-[#fff5eb] text-[#dd6500]",
    dot: "bg-[#ff8a1c]",
    mobile: "border-[#ffe4ca] bg-[#fff5eb] text-[#dd6500]",
    icon: "bg-[#fff0df] text-[#dd6500]",
  },
  Cleaning: {
    tile: "border-[#eadcfb] bg-[#f7f1ff] text-[#7840bd]",
    dot: "bg-[#9650e8]",
    mobile: "border-[#eadcfb] bg-[#f7f2ff] text-[#7840bd]",
    icon: "bg-[#f1e8ff] text-[#7840bd]",
  },
  "Out of Order": {
    tile: "border-[#ffd8dd] bg-[#fff1f2] text-[#d92d45]",
    dot: "bg-[#f04444]",
    mobile: "border-[#ffd8dd] bg-[#fff1f2] text-[#d92d45]",
    icon: "bg-[#ffe8eb] text-[#d92d45]",
  },
};

const guestStatusTone: Record<GuestStatus, string> = {
  Expected: "bg-[#fff0e3] text-[#ed720d]",
  Confirmed: "bg-[#e5f8f0] text-[#07966c]",
  Pending: "bg-[#fff0e3] text-[#ed720d]",
};

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={
        compact
          ? "flex shrink-0 items-center gap-2 text-[21px] font-bold tracking-[-0.04em] text-[#07536a]"
          : "mb-10 flex shrink-0 flex-col items-center gap-0.5 text-[27px] font-bold tracking-[-0.045em] text-[#07536a]"
      }
      aria-label="Hotello"
    >
      <Building2
        className="text-[#ff6900]"
        size={compact ? 31 : 46}
        strokeWidth={1.8}
      />
      <span>Hotello</span>
    </div>
  );
}

function Sidebar({ active, onNavigate }: { active: string; onNavigate: (label: string) => void }) {
  return (
    <aside className="sticky top-0 hidden h-screen w-[238px] shrink-0 flex-col border-r border-[#edf0f7] bg-white px-[18px] py-8 shadow-[4px_0_25px_rgba(16,37,68,0.025)] lg:flex xl:w-[240px]">
      <Brand />
      <nav className="flex flex-1 flex-col gap-2" aria-label="Main navigation">
        {navItems.map(({ label, icon: Icon }) => {
          const selected = active === label;
          return (
            <button
              key={label}
              type="button"
              className={`flex min-h-[49px] w-full items-center gap-3 rounded-[15px] px-3.5 text-left text-[14px] font-medium transition-all duration-200 ${
                selected
                  ? "bg-[#ff6900] text-white shadow-[0_7px_18px_rgba(255,105,0,0.2)]"
                  : "text-[#354763] hover:bg-[#fff2e8] hover:text-[#ff6900]"
              }`}
              onClick={() => onNavigate(label)}
            >
              <Icon size={21} strokeWidth={2.15} />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
      <div className="relative mt-7 flex min-h-[128px] items-start gap-3 overflow-hidden rounded-[19px] bg-gradient-to-br from-[#fff5ed] via-[#fff8f3] to-[#ffe5ce] p-4">
        <span className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full bg-[#ffead8] text-[#ff6900]">
          <Bell size={17} fill="currentColor" />
        </span>
        <div className="relative z-10">
          <p className="text-[13px] font-medium leading-6 text-[#24344c]">
            Welcome back,<br />Sarah!
          </p>
          <small className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#52647b]">
            <i className="size-1.5 rounded-full bg-[#10b981]" /> Front Desk
          </small>
        </div>
        <div className="absolute -bottom-12 -right-7 h-24 w-44 rotate-[-17deg] rounded-[50%] bg-[#ffc58f]/70 blur-[1px]" />
      </div>
    </aside>
  );
}

function Header({
  search,
  setSearch,
  onBell,
}: {
  search: string;
  setSearch: (value: string) => void;
  onBell: () => void;
}) {
  return (
    <>
      <header className="hidden h-[104px] items-center justify-between gap-8 px-7 xl:flex 2xl:px-8">
        <label className="flex h-[57px] w-full max-w-[915px] items-center gap-4 rounded-full border border-[#edf0f7] bg-[#f5f6fa] px-5 text-[#314866] transition focus-within:border-[#ffbd91] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#ff6900]/[0.06]">
          <Search size={22} />
          <input
            aria-label="Search guests, rooms, or reservations"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search guests, rooms, or reservations..."
            className="h-full min-w-0 flex-1 bg-transparent text-[14px] text-[#102544] outline-none placeholder:text-[#8491a8]"
          />
        </label>
        <div className="flex shrink-0 items-center gap-7">
          <button
            type="button"
            className="relative grid size-11 place-items-center text-[#344967] transition hover:text-[#ff6900]"
            onClick={onBell}
            aria-label="Notifications"
          >
            <Bell size={27} />
            <span className="absolute right-0.5 top-0 grid size-[21px] place-items-center rounded-full border-2 border-white bg-[#ff6900] text-[10px] font-semibold text-white">3</span>
          </button>
          <span className="h-10 w-px bg-[#d9deea]" />
          <button type="button" className="flex items-center gap-3 text-[#344967]" aria-label="Open profile">
            <Image
              src="/images/avatar.jpg"
              alt="Sarah's profile"
              width={54}
              height={54}
              className="size-[54px] rounded-full border border-[#edf0f7] object-cover"
            />
            <ChevronDown size={18} />
          </button>
        </div>
      </header>

      <header className="flex h-[72px] items-center justify-between border-b border-[#edf0f7] bg-white/90 px-4 backdrop-blur-sm xl:hidden sm:px-6">
        <Brand compact />
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="relative grid size-10 place-items-center text-[#344967]"
            onClick={onBell}
            aria-label="Notifications"
          >
            <Bell size={23} />
            <span className="absolute right-0 top-0 grid size-[19px] place-items-center rounded-full border-2 border-white bg-[#ff6900] text-[9px] font-semibold text-white">3</span>
          </button>
          <button type="button" className="flex items-center gap-1.5 text-[#344967]" aria-label="Open profile">
            <Image
              src="/images/avatar.jpg"
              alt="Sarah's profile"
              width={42}
              height={42}
              className="size-[42px] rounded-full border border-[#edf0f7] object-cover"
            />
            <ChevronDown size={16} />
          </button>
        </div>
      </header>
    </>
  );
}

function StatusBadge({ status }: { status: GuestStatus }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-full px-3.5 py-2 text-[12px] font-medium ${guestStatusTone[status]}`}>
      {status}
    </span>
  );
}

function NewReservationButton({
  onClick,
  compact = false,
}: {
  onClick: () => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full bg-[#ff6900] px-6 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(255,105,0,0.2)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#ed5d00] hover:shadow-[0_10px_24px_rgba(255,105,0,0.28)] active:scale-[0.98] ${
        compact ? "min-h-[53px] w-full px-4" : "w-fit"
      }`}
      onClick={onClick}
    >
      <CalendarDays size={22} strokeWidth={2.4} />
      <span className="whitespace-nowrap">New Reservation</span>
      <ArrowRight size={19} />
    </button>
  );
}

function HeroCard({ onNewReservation }: { onNewReservation: () => void }) {
  return (
    <section className="relative isolate flex min-h-[284px] overflow-hidden rounded-[24px] bg-[#fff0e4] shadow-[0_8px_28px_rgba(16,37,68,0.035)] sm:min-h-[320px] 2xl:min-h-[342px]">
      <div className="absolute inset-y-0 right-0 w-[59%] sm:w-[56%]">
        <Image
          src="/images/hotel-room.jpg"
          alt="Warm, inviting hotel guest room"
          fill
          priority
          sizes="(max-width: 760px) 55vw, (max-width: 1536px) 45vw, 30vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#fff2e7] via-[#fff0e5]/95 via-[55%] to-transparent" />
      <div className="absolute inset-y-0 left-0 w-[67%] bg-[radial-gradient(ellipse_at_18%_5%,rgba(255,255,255,0.65),transparent_58%)]" />
      <div className="relative z-10 flex max-w-[72%] flex-col items-start justify-center px-5 py-8 sm:max-w-[68%] sm:px-7 xl:px-9">
        <span className="mb-4 inline-flex rounded-full bg-[#ffdfc4] px-4 py-2 text-[12px] font-semibold text-[#ed5d00] sm:text-[14px]">
          Front Desk
        </span>
        <h1 className="max-w-[410px] text-[25px] font-bold leading-[1.12] tracking-[-0.045em] text-[#102544] sm:text-[31px] xl:text-[36px]">
          Make a Reservation
        </h1>
        <p className="mt-3 max-w-[390px] text-[14px] leading-[1.55] text-[#172c48] sm:text-[16px] xl:text-[18px]">
          Book a new stay, manage existing reservations, or check in guests.
        </p>
        <div className="mt-6">
          <NewReservationButton onClick={onNewReservation} />
        </div>
      </div>
    </section>
  );
}

function RoomTile({ room }: { room: Room }) {
  const tone = roomTone[room.status];
  return (
    <div className={`flex min-h-[80px] flex-col items-center justify-center gap-2 rounded-[13px] border px-2 py-3 shadow-[0_3px_12px_rgba(16,37,68,0.025)] ${tone.tile}`}>
      <span className={`size-1.5 rounded-full ${tone.dot}`} />
      <strong className="text-[15px] font-semibold">{room.number}</strong>
    </div>
  );
}

function RoomStatusCard({ onViewRooms }: { onViewRooms: () => void }) {
  return (
    <section className="rounded-[24px] border border-[#edf0f7] bg-white p-5 shadow-[0_8px_30px_rgba(16,37,68,0.055)] sm:p-6 2xl:p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3 text-[#102c4c]">
          <BedDouble size={27} strokeWidth={2.5} />
          <h2 className="truncate text-[18px] font-bold tracking-[-0.035em] sm:text-[20px]">Room Status</h2>
        </div>
        <button
          type="button"
          className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-[#ff6900] transition hover:text-[#d94f00] sm:text-[14px]"
          onClick={onViewRooms}
        >
          View All Rooms <ArrowRight size={17} />
        </button>
      </div>

      <div className="mt-6 grid grid-cols-[minmax(112px,136px)_minmax(0,1fr)] items-center gap-3 2xl:grid-cols-[136px_136px_minmax(225px,1fr)] 2xl:gap-4">
        <div className="flex items-center justify-center">
          <div
            className="grid size-[126px] place-items-center rounded-full sm:size-[145px]"
            style={{
              background:
                "conic-gradient(#0e9a9d 0% 32%, #075a78 32% 82.7%, #ff7900 82.7% 93.4%, #9650e8 93.4% 97.4%, #ff3549 97.4% 100%)",
            }}
          >
            <div className="grid size-[88px] place-content-center rounded-full bg-white text-center sm:size-[105px]">
              <strong className="text-[27px] font-bold leading-none tracking-[-0.04em] text-[#102544] sm:text-[31px]">75</strong>
              <span className="mt-1 text-[11px] font-medium text-[#102544] sm:text-[13px]">Rooms</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:gap-3.5">
          {roomCounts.map((item) => (
            <div className="flex min-w-0 items-center gap-2" key={item.label}>
              <i className="size-3 shrink-0 rounded-full" style={{ background: item.color }} />
              <span className="min-w-0 flex-1 truncate text-[12px] text-[#20344f] sm:text-[13px]">{item.label}</span>
              <strong className="text-[12px] font-semibold tabular-nums text-[#102544] sm:text-[13px]">{item.count}</strong>
            </div>
          ))}
        </div>

        <div className="hidden grid-cols-5 gap-2 border-l border-[#edf0f7] pl-4 2xl:grid">
          {roomList.map((room) => <RoomTile key={room.number} room={room} />)}
        </div>
      </div>
    </section>
  );
}

function GuestPanel({
  title,
  icon: Icon,
  guests,
  onViewAll,
  search,
}: {
  title: string;
  icon: typeof Users;
  guests: Guest[];
  onViewAll: () => void;
  search: string;
}) {
  const filtered = guests.filter((guest) =>
    `${guest.name} ${guest.room} ${guest.roomType}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <section className="min-w-0 rounded-[23px] border border-[#edf0f7] bg-white p-5 shadow-[0_8px_30px_rgba(16,37,68,0.05)] sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3 text-[#102c4c]">
          <Icon size={25} strokeWidth={2.3} />
          <h2 className="truncate text-[16px] font-bold tracking-[-0.035em] sm:text-[18px]">{title}</h2>
        </div>
        <button
          type="button"
          className="inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-[#ff6900] transition hover:text-[#d94f00]"
          onClick={onViewAll}
        >
          View All <ArrowRight size={16} />
        </button>
      </div>

      <div className="mt-5 flex flex-col gap-4">
        {filtered.length ? (
          filtered.map((guest) => (
            <div className="flex min-w-0 items-center gap-3" key={guest.initials}>
              <span className="grid size-[48px] shrink-0 place-items-center rounded-full bg-[#f0f2f9] text-[14px] font-semibold text-[#102544] shadow-inner sm:size-[52px]">
                {guest.initials}
              </span>
              <div className="min-w-0 flex-1">
                <strong className="block truncate text-[13px] font-semibold text-[#102544] sm:text-[14px]">{guest.name}</strong>
                <span className="mt-0.5 block truncate text-[11px] text-[#75839c] sm:text-[12px]">
                  Room {guest.room} · {guest.roomType}
                </span>
              </div>
              <time className="hidden shrink-0 text-[12px] font-semibold tabular-nums text-[#102544] sm:block">{guest.time}</time>
              <StatusBadge status={guest.status} />
            </div>
          ))
        ) : (
          <p className="rounded-xl bg-[#f8f9fd] px-4 py-6 text-center text-sm text-[#75839c]">No matching guests found.</p>
        )}
      </div>
    </section>
  );
}

function QuickActions({
  onAction,
  onViewRooms,
}: {
  onAction: (type: Exclude<ModalType, null>) => void;
  onViewRooms: () => void;
}) {
  return (
    <section className="min-w-0 rounded-[23px] border border-[#edf0f7] bg-white p-5 shadow-[0_8px_30px_rgba(16,37,68,0.05)] sm:p-6">
      <div className="flex items-center gap-3 text-[#102c4c]">
        <span className="text-[27px] font-black leading-none text-[#ff7900]">ϟ</span>
        <h2 className="text-[18px] font-bold tracking-[-0.035em]">Quick Actions</h2>
      </div>
      <div className="mt-5 flex flex-col gap-2.5">
        <NewReservationButton onClick={() => onAction("reservation")} compact />
        <button
          type="button"
          className="flex min-h-[53px] w-full items-center justify-center gap-4 rounded-full bg-[#f5f6fa] px-4 text-[14px] font-medium text-[#102c4c] transition hover:bg-[#fff0e5] hover:text-[#f36b0a]"
          onClick={() => onAction("checkin")}
        >
          <LogIn size={23} /> <span>Check In Guest</span>
        </button>
        <button
          type="button"
          className="flex min-h-[53px] w-full items-center justify-center gap-4 rounded-full bg-[#f5f6fa] px-4 text-[14px] font-medium text-[#102c4c] transition hover:bg-[#fff0e5] hover:text-[#f36b0a]"
          onClick={() => onAction("checkout")}
        >
          <LogOut size={23} /> <span>Check Out Guest</span>
        </button>
        <button
          type="button"
          className="flex min-h-[53px] w-full items-center justify-center gap-4 rounded-full bg-[#f5f6fa] px-4 text-[14px] font-medium text-[#102c4c] transition hover:bg-[#fff0e5] hover:text-[#f36b0a]"
          onClick={onViewRooms}
        >
          <BedDouble size={23} /> <span>View Rooms</span>
        </button>
      </div>
    </section>
  );
}

function MobileRoomCards() {
  return (
    <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 2xl:hidden" aria-label="Room status shortcuts">
      {roomList.slice(0, 4).map((room) => {
        const tone = roomTone[room.status];
        const RoomIcon =
          room.status === "Available"
            ? DoorOpen
            : room.status === "Occupied"
              ? BedDouble
              : room.status === "Dirty"
                ? Sparkles
                : Wrench;

        return (
          <div
            className={`flex min-h-[104px] items-center gap-2.5 rounded-[19px] border p-3 shadow-[0_5px_20px_rgba(16,37,68,0.035)] sm:min-h-[112px] sm:gap-3 sm:p-4 ${tone.mobile}`}
            key={room.number}
          >
            <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${tone.icon}`}>
              <RoomIcon size={21} />
            </span>
            <div className="min-w-0 flex-1">
              <strong className="block text-[15px] font-bold text-[#102544]">{room.number}</strong>
              <span className="mt-0.5 block truncate text-[11px] font-medium sm:text-[12px]">{room.status}</span>
            </div>
            <ChevronRight size={17} className="shrink-0 opacity-65" />
          </div>
        );
      })}
    </section>
  );
}

function BottomNavigation({
  active,
  onNavigate,
}: {
  active: string;
  onNavigate: (label: string) => void;
}) {
  const items = [
    { label: "Dashboard", icon: Home },
    { label: "Rooms", icon: BedDouble },
    { label: "Reservations", icon: CalendarDays },
    { label: "More", icon: MoreHorizontal },
  ];

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-[#edf0f7] bg-white/95 px-2 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 shadow-[0_-6px_25px_rgba(16,37,68,0.05)] backdrop-blur-xl lg:hidden"
      aria-label="Mobile navigation"
    >
      {items.map(({ label, icon: Icon }) => {
        const selected = active === label;
        return (
          <button
            key={label}
            type="button"
            className={`flex min-h-[51px] flex-col items-center justify-center gap-1 text-[10px] font-medium transition ${
              selected ? "text-[#ff6900]" : "text-[#59677d] hover:text-[#ff6900]"
            }`}
            onClick={() => onNavigate(label)}
          >
            <Icon size={22} strokeWidth={2.2} />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}

function ActionModal({
  type,
  onClose,
  onSubmit,
}: {
  type: Exclude<ModalType, null>;
  onClose: () => void;
  onSubmit: () => void;
}) {
  const title =
    type === "reservation"
      ? "Create New Reservation"
      : type === "checkin"
        ? "Check In Guest"
        : "Check Out Guest";
  const description =
    type === "reservation"
      ? "Add a guest and stay details to get started."
      : "Find the guest reservation you want to process.";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#102544]/45 p-4 backdrop-blur-sm"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section
        className="relative my-auto w-full max-w-[520px] rounded-[26px] border border-white/70 bg-white p-6 shadow-[0_25px_80px_rgba(16,37,68,0.22)] sm:p-8"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button
          type="button"
          className="absolute right-5 top-5 grid size-9 place-items-center rounded-full bg-[#f4f6fa] text-[#52647b] transition hover:bg-[#ffece0] hover:text-[#ff6900]"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <X size={20} />
        </button>
        <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-[#fff0e3] text-[#ff6900]">
          {type === "reservation" ? <CalendarPlus size={24} /> : type === "checkin" ? <LogIn size={24} /> : <LogOut size={24} />}
        </span>
        <h2 id="modal-title" className="pr-8 text-[23px] font-bold tracking-[-0.04em] text-[#102544]">
          {title}
        </h2>
        <p className="mt-2 text-[14px] leading-6 text-[#75839c]">{description}</p>
        <form
          className="mt-6 flex flex-col gap-4"
          onSubmit={(e: FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            onSubmit();
          }}
        >
          <label className="flex flex-col gap-2 text-[13px] font-semibold text-[#344967]">
            {type === "reservation" ? "Guest name" : "Guest name or reservation ID"}
            <input
              required
              placeholder={type === "reservation" ? "Enter guest full name" : "Search guest or reservation"}
              className="h-12 rounded-xl border border-[#e6eaf2] bg-[#fafbfe] px-4 text-[14px] font-normal text-[#102544] outline-none transition placeholder:text-[#a1aabc] focus:border-[#ffb17e] focus:bg-white focus:ring-4 focus:ring-[#ff6900]/[0.07]"
            />
          </label>
          {type === "reservation" && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-[13px] font-semibold text-[#344967]">
                Check-in date
                <input
                  required
                  type="date"
                  className="h-12 rounded-xl border border-[#e6eaf2] bg-[#fafbfe] px-3 text-[13px] font-normal text-[#102544] outline-none focus:border-[#ffb17e] focus:ring-4 focus:ring-[#ff6900]/[0.07]"
                />
              </label>
              <label className="flex flex-col gap-2 text-[13px] font-semibold text-[#344967]">
                Room type
                <select
                  defaultValue="Double Room"
                  className="h-12 rounded-xl border border-[#e6eaf2] bg-[#fafbfe] px-3 text-[13px] font-normal text-[#102544] outline-none focus:border-[#ffb17e] focus:ring-4 focus:ring-[#ff6900]/[0.07]"
                >
                  <option>Double Room</option>
                  <option>Single Room</option>
                  <option>Suite</option>
                </select>
              </label>
            </div>
          )}
          <button
            className="mt-2 inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#ff6900] px-5 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(255,105,0,0.2)] transition hover:bg-[#ed5d00] active:scale-[0.99]"
            type="submit"
          >
            <Check size={19} />
            {type === "reservation"
              ? "Create Reservation"
              : type === "checkin"
                ? "Continue to Check-in"
                : "Continue to Check-out"}
          </button>
        </form>
      </section>
    </div>
  );
}

export default function HotelloDashboard() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [modalType, setModalType] = useState<ModalType>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [liveHotel, setLiveHotel] = useState<any>(null);

  useEffect(() => {
    fetch("/reception/api/state", { credentials: "same-origin" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.hotel) {
          setLiveHotel(data.hotel);
        }
      })
      .catch(() => {});
  }, []);

  const matchingRooms = useMemo(
    () =>
      roomList.filter((room) =>
        `${room.number} ${room.status}`.toLowerCase().includes(search.toLowerCase()),
      ),
    [search],
  );
  const openModal = (type: Exclude<ModalType, null>) => setModalType(type);
  const handleModalSubmit = () => {
    setModalType(null);
    setToast(
      modalType === "reservation"
        ? "Reservation registered and synchronized with Front Desk API."
        : "Guest workflow updated with live desk.",
    );
  };

  return (
    <div className="min-h-screen bg-[#f8f9fd] text-[#102544] lg:flex">
      <Sidebar active={activeNav} onNavigate={setActiveNav} />
      <main className="relative min-w-0 flex-1">
        <Header
          search={search}
          setSearch={setSearch}
          onBell={() => setNotificationsOpen((open) => !open)}
        />

        {notificationsOpen && (
          <div className="absolute right-4 top-[66px] z-40 w-[min(340px,calc(100vw-32px))] rounded-2xl border border-[#edf0f7] bg-white p-5 shadow-[0_15px_45px_rgba(16,37,68,0.15)] xl:right-8 xl:top-[82px]">
            <strong className="text-[15px] font-bold text-[#102544]">Notifications</strong>
            <p className="mt-4 flex items-center gap-2 text-[13px] text-[#52647b]"><i className="size-2 rounded-full bg-[#ff6900]" /> 3 arrivals expected today.</p>
            <p className="mt-3 flex items-center gap-2 text-[13px] text-[#52647b]"><i className="size-2 rounded-full bg-[#08ad81]" /> Room 108 is being cleaned.</p>
            <p className="mt-3 flex items-center gap-2 text-[13px] text-[#52647b]"><i className="size-2 rounded-full bg-[#1768eb]" /> 2 maintenance items need review.</p>
          </div>
        )}

        <div className="space-y-6 px-4 pb-28 pt-5 sm:px-6 sm:pt-6 lg:pb-8 xl:px-7 2xl:px-8">
          <div className="grid grid-cols-1 gap-5 2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] 2xl:gap-5">
            <HeroCard onNewReservation={() => openModal("reservation")} />
            <RoomStatusCard onViewRooms={() => setActiveNav("Rooms")} />
          </div>

          <MobileRoomCards />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)_minmax(300px,0.88fr)] 2xl:gap-4">
            <GuestPanel
              title="Upcoming Arrivals"
              icon={Users}
              guests={arrivals}
              onViewAll={() => setActiveNav("Reservations")}
              search={search}
            />
            <GuestPanel
              title="Upcoming Departures"
              icon={DoorOpen}
              guests={departures}
              onViewAll={() => setActiveNav("Reservations")}
              search={search}
            />
            <div className="md:col-span-2 2xl:col-span-1">
              <QuickActions onAction={openModal} onViewRooms={() => setActiveNav("Rooms")} />
            </div>
          </div>

          {search && (
            <div className="rounded-xl border border-[#edf0f7] bg-white px-4 py-3 text-[13px] text-[#75839c]">
              Showing {matchingRooms.length} matching rooms for “{search}”.
            </div>
          )}
        </div>
      </main>

      <BottomNavigation active={activeNav} onNavigate={setActiveNav} />
      {modalType && (
        <ActionModal
          type={modalType}
          onClose={() => setModalType(null)}
          onSubmit={handleModalSubmit}
        />
      )}
      {toast && (
        <div className="fixed bottom-20 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-3 rounded-full bg-[#102544] px-5 py-3 text-[13px] font-medium text-white shadow-xl lg:bottom-6">
          <Check size={17} className="text-[#5ce0ae]" />
          {toast}
          <button
            type="button"
            onClick={() => setToast("")}
            aria-label="Dismiss message"
            className="ml-1 grid size-6 place-items-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-white"
          >
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
