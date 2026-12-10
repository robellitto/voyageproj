'use client';

import { useHotello } from '@/hooks/useHotello';

export function SettingsPage() {
  const { staff, setStaff } = useHotello();

  return (
    <>
      <div className="page-title">
        <div>
          <h1>Settings</h1>
          <p>Customize this front desk preview.</p>
        </div>
      </div>
      <section className="panel settings-panel">
        <label>
          Front desk name
          <input
            value={staff}
            onChange={(event) => setStaff(event.target.value)}
            maxLength={30}
          />
        </label>
        <p>
          Hotello uses sample data. Changes apply only to this session and reset
          when you refresh.
        </p>
      </section>
    </>
  );
}
