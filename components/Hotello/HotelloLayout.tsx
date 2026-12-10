'use client';

import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { useHotello } from '@/hooks/useHotello';
import { Sidebar } from './layout/Sidebar';
import { TopBar } from './layout/TopBar';
import { BottomNavigation } from './layout/BottomNavigation';
import { DashboardPage } from './dashboard/DashboardPage';
import { RoomsPage } from './rooms/RoomsPage';
import { BookingsPage } from './bookings/BookingsPage';
import { ReportsPage } from './ReportsPage';
import { SettingsPage } from './SettingsPage';
import { HotelloDialogs } from './HotelloDialogs';

export function HotelloLayout() {
  const { view, message, setMessage } = useHotello();

  useEffect(() => {
    document.title = 'Hotello — Front Desk';
  }, []);

  const renderCurrentPage = () => {
    if (view === 'Dashboard') return <DashboardPage />;
    if (['Rooms', 'Housekeeping', 'Maintenance'].includes(view)) {
      return <RoomsPage />;
    }
    if (['Reservations', 'Check-in / Check-out', 'Guests', 'Payments'].includes(view)) {
      return <BookingsPage />;
    }
    if (view === 'Reports') return <ReportsPage />;
    return <SettingsPage />;
  };

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="workspace">
        <TopBar />
        {renderCurrentPage()}
      </main>

      <BottomNavigation />

      {message && (
        <div className="toast" role="status">
          <Check size={18} aria-hidden="true" />
          {message}
          <button
            className="icon-button"
            aria-label="Dismiss message"
            onClick={() => setMessage('')}
            type="button"
          >
            <X size={17} />
          </button>
        </div>
      )}

      <HotelloDialogs />
    </div>
  );
}
