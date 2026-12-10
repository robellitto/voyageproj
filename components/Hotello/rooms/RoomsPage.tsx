'use client';

import type { LucideIcon } from 'lucide-react';
import {
  ArrowRight,
  BedDouble,
  Brush,
  Grid2X2,
  List,
  Plus,
  Users,
  Wrench,
} from 'lucide-react';
import { useMemo } from 'react';
import { useHotello } from '@/hooks/useHotello';
import {
  roomMatchesQuery,
  STATUSES,
  STATUS_TONE,
  type Status,
} from '@/handlers/hotello-data';
import { Photo } from '../shared/Photo';
import { StatusBadge } from '../shared/StatusBadge';

const roomStatusIcons = {
  Available: BedDouble,
  Occupied: Users,
  Dirty: Brush,
  Cleaning: Wrench,
  'Out of Order': Wrench,
} satisfies Record<Status, LucideIcon>;

export function RoomsPage() {
  const {
    view,
    rooms,
    totals,
    filter,
    setFilter,
    floor,
    setFloor,
    list,
    setList,
    query,
    setOverlay,
    openRoom,
  } = useHotello();

  const floors = useMemo(
    () => [...new Set(rooms.map((room) => Math.floor(room.id / 100)))],
    [rooms],
  );

  const visibleRooms = rooms.filter(
    (room) =>
      (view !== 'Housekeeping' || ['Dirty', 'Cleaning'].includes(room.status)) &&
      (view !== 'Maintenance' || room.status === 'Out of Order') &&
      (filter === 'All Rooms' || room.status === filter) &&
      (floor === 'all' || Math.floor(room.id / 100) === Number(floor)) &&
      roomMatchesQuery(room, query),
  );

  const subtitle =
    view === 'Rooms'
      ? 'Manage and monitor all hotel rooms.'
      : view === 'Housekeeping'
        ? 'See rooms that are dirty or being cleaned.'
        : 'Monitor rooms that are out of order.';

  return (
    <>
      <div className="page-title">
        <div>
          <h1>{view}</h1>
          <p>{subtitle}</p>
        </div>
        {view === 'Rooms' && (
          <button
            className="primary"
            onClick={() => setOverlay('add')}
            type="button"
          >
            <Plus size={19} /> Add Room
          </button>
        )}
      </div>

      {view === 'Rooms' && (
        <div className="room-stats">
          {(['Available', 'Occupied', 'Dirty', 'Out of Order'] as Status[]).map(
            (status) => {
              const Icon = roomStatusIcons[status];

              return (
                <button
                  className={`stat ${STATUS_TONE[status]}`}
                  key={status}
                  aria-pressed={filter === status}
                  onClick={() =>
                    setFilter(filter === status ? 'All Rooms' : status)
                  }
                  type="button"
                >
                  <span className="stat-icon">
                    <Icon size={29} aria-hidden="true" />
                  </span>
                  <span>
                    <strong>{totals[status]}</strong>
                    <small>
                      {status === 'Out of Order' ? 'Maintenance' : status}
                    </small>
                  </span>
                </button>
              );
            },
          )}
        </div>
      )}

      <div className="panel room-toolbar">
        {view === 'Rooms' && (
          <div className="filters" aria-label="Filter by room status">
            {(['All Rooms', ...STATUSES] as const).map((status) => (
              <button
                className="pill"
                key={status}
                aria-pressed={filter === status}
                onClick={() => setFilter(status)}
                type="button"
              >
                {status === 'Out of Order' ? 'Maintenance' : status}
              </button>
            ))}
          </div>
        )}

        <div className="room-controls">
          <label>
            Floor
            <select value={floor} onChange={(event) => setFloor(event.target.value)}>
              <option value="all">All Floors</option>
              {floors.map((floorNumber) => (
                <option key={floorNumber} value={floorNumber}>
                  Floor {floorNumber}
                </option>
              ))}
            </select>
          </label>
          <div className="layout-toggle">
            <button
              className="icon-button"
              aria-label="Grid view"
              aria-pressed={!list}
              onClick={() => setList(false)}
              type="button"
            >
              <Grid2X2 size={17} />
            </button>
            <button
              className="icon-button"
              aria-label="List view"
              aria-pressed={list}
              onClick={() => setList(true)}
              type="button"
            >
              <List size={17} />
            </button>
          </div>
        </div>
      </div>

      {visibleRooms.length ? (
        <div className={`room-cards ${list ? 'list-mode' : ''}`}>
          {visibleRooms.map((room) => (
            <button
              className={`panel room-card ${STATUS_TONE[room.status]}`}
              key={room.id}
              aria-label={`View details for room ${room.id}`}
              onClick={() => openRoom(room.id)}
              type="button"
            >
              <span className="room-card-info">
                <strong>{room.id}</strong>
                <StatusBadge dot label={room.status} />
                <small>{room.type}</small>
              </span>
              <Photo />
              <span className="room-card-link">
                View Details <ArrowRight size={16} aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="panel empty">No rooms match these filters.</div>
      )}
    </>
  );
}
