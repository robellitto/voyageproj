import type { LucideIcon } from 'lucide-react';
import {
  BedDouble,
  Brush,
  CalendarDays,
  BarChart3,
  CreditCard,
  DoorOpen,
  House,
  Settings,
  Wrench,
  Users,
} from 'lucide-react';
import type { View } from '@/contexts/HotelloContext';

export const navigation: { label: View; icon: LucideIcon }[] = [
  { label: 'Dashboard', icon: House },
  { label: 'Rooms', icon: BedDouble },
  { label: 'Reservations', icon: CalendarDays },
  { label: 'Check-in / Check-out', icon: DoorOpen },
  { label: 'Housekeeping', icon: Brush },
  { label: 'Maintenance', icon: Wrench },
  { label: 'Guests', icon: Users },
  { label: 'Payments', icon: CreditCard },
  { label: 'Reports', icon: BarChart3 },
  { label: 'Settings', icon: Settings },
];
