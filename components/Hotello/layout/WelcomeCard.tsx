'use client';

import { Bell } from 'lucide-react';
import { useHotello } from '@/hooks/useHotello';

export function WelcomeCard() {
  const { staff } = useHotello();

  return (
    <div className="welcome">
      <span className="welcome-bell">
        <Bell size={18} aria-hidden="true" />
      </span>
      <div>
        Welcome back,
        <br />
        {staff}!
        <small>
          <i aria-hidden="true" /> Front Desk
        </small>
      </div>
      <span className="welcome-art" aria-hidden="true" />
    </div>
  );
}
