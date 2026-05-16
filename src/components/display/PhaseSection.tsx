import { PhaseBadge } from '@/components/ui/PhaseBadge';
import type { FeatureItem, Phase } from '@/types';

interface PhaseSectionProps {
  phase: Phase;
  features: FeatureItem[];
}

const phaseColors: Record<Phase, string> = {
  MVP: 'border-green-200 bg-green-50',
  'v1.0': 'border-blue-200 bg-blue-50',
  'v2.0': 'border-purple-200 bg-purple-50',
};

export function PhaseSection({ phase, features }: PhaseSectionProps) {
  return (
    <div className={`rounded-xl border p-4 ${phaseColors[phase]}`}>
      <div className="flex items-center justify-between mb-3">
        <PhaseBadge phase={phase} />
        <span className="text-xs text-gray-500">{features.length} 件</span>
      </div>
      {features.length === 0 ? (
        <p className="text-xs text-gray-400 py-2">まだ追加されていません</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {features.map((f) => (
            <li key={f.id} className="rounded-lg bg-white border border-gray-100 px-3 py-2 shadow-xs">
              <p className="text-sm font-medium text-gray-800">{f.title}</p>
              {f.description && (
                <p className="text-xs text-gray-500 mt-0.5">{f.description}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
