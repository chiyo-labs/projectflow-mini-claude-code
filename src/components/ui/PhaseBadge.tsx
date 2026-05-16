import type { Phase } from '@/types';

interface PhaseBadgeProps {
  phase: Phase;
}

const phaseStyles: Record<Phase, string> = {
  MVP: 'bg-green-100 text-green-700 border-green-200',
  'v1.0': 'bg-blue-100 text-blue-700 border-blue-200',
  'v2.0': 'bg-purple-100 text-purple-700 border-purple-200',
};

export function PhaseBadge({ phase }: PhaseBadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${phaseStyles[phase]}`}>
      {phase}
    </span>
  );
}
