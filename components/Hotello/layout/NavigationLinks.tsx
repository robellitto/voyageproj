'use client';

import { navigation } from './navigation';
import { useHotello } from '@/hooks/useHotello';

export function NavigationLinks() {
  const { view, goToView } = useHotello();

  return (
    <nav className="side-nav" aria-label="Main navigation">
      {navigation.map(({ label, icon: Icon }) => (
        <button
          key={label}
          type="button"
          onClick={() => goToView(label)}
          aria-current={view === label ? 'page' : undefined}
        >
          <Icon size={21} aria-hidden="true" />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}
