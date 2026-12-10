'use client';

import { MoreHorizontal } from 'lucide-react';
import { navigation } from './navigation';
import { useHotello } from '@/hooks/useHotello';

export function BottomNavigation() {
  const { view, goToView, setOverlay } = useHotello();

  return (
    <nav className="bottom-nav" aria-label="Mobile navigation">
      {navigation.slice(0, 3).map(({ label, icon: Icon }) => (
        <button
          key={label}
          type="button"
          aria-current={view === label ? 'page' : undefined}
          onClick={() => goToView(label)}
        >
          <Icon size={20} aria-hidden="true" />
          {label}
        </button>
      ))}
      <button
        type="button"
        onClick={() => setOverlay('menu')}
        aria-label="More navigation options"
      >
        <MoreHorizontal size={20} aria-hidden="true" />
        More
      </button>
    </nav>
  );
}
