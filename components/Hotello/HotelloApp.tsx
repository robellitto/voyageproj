'use client';

import { HotelloProvider } from '@/contexts/HotelloContext';
import { HotelloLayout } from './HotelloLayout';

export default function HotelloApp() {
  return (
    <HotelloProvider>
      <HotelloLayout />
    </HotelloProvider>
  );
}
