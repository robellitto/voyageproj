import { STATUSES, STATUS_TONE, type Status } from '@/handlers/hotello-data';

type StatusBadgeProps = {
  label: string;
  dot?: boolean;
};

export function StatusBadge({ label, dot = false }: StatusBadgeProps) {
  const tone = STATUSES.includes(label as Status)
    ? STATUS_TONE[label as Status]
    : ['Confirmed', 'Checked In', 'Paid'].includes(label)
      ? 'mint'
      : label === 'Checked Out'
        ? 'blue'
        : 'peach';

  return (
    <span className={`badge ${tone}`}>
      {dot && <i aria-hidden="true" />}
      {label}
    </span>
  );
}
