'use client';

import { useContext } from 'react';
import { HotelloContext } from '@/contexts/HotelloContext';

export function useHotello() {
  const context = useContext(HotelloContext);

  if (!context) {
    throw new Error('useHotello must be used inside HotelloProvider.');
  }

  return context;
}
