'use client';

import type { FormEvent } from 'react';
import { Plus } from 'lucide-react';
import { useHotello } from '@/hooks/useHotello';
import { ROOM_TYPES } from '@/handlers/hotello-data';

export function AddRoomForm() {
  const { error, createRoom } = useHotello();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    createRoom({
      id: Number(formData.get('number')),
      type: String(formData.get('type') ?? ROOM_TYPES[0]),
    });
  };

  return (
    <form className="dialog-content form" onSubmit={handleSubmit}>
      <h2>Add Room</h2>
      <label>
        Room number
        <input
          name="number"
          type="number"
          min="100"
          max="9999"
          step="1"
          required
          placeholder="e.g. 401"
        />
      </label>
      <label>
        Room type
        <select name="type" defaultValue={ROOM_TYPES[0]}>
          {ROOM_TYPES.map((roomType) => (
            <option key={roomType} value={roomType}>
              {roomType}
            </option>
          ))}
        </select>
      </label>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button className="primary" type="submit">
        <Plus size={18} /> Add Room
      </button>
    </form>
  );
}
