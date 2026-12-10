'use client';

import { Brand } from '../shared/Brand';
import { NavigationLinks } from './NavigationLinks';
import { WelcomeCard } from './WelcomeCard';
import { useHotello } from '@/hooks/useHotello';

export function Sidebar() {
  const { goToView } = useHotello();

  return (
    <aside className="sidebar">
      <button
        className="brand-button"
        onClick={() => goToView('Dashboard')}
        aria-label="Hotello dashboard"
        type="button"
      >
        <Brand />
      </button>
      <NavigationLinks />
      <WelcomeCard />
    </aside>
  );
}
