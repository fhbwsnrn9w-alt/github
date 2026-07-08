import { cn } from '@/lib/utils';

interface ProgressBarProps {
  percent: number;
  className?: string;
  barClassName?: string;
  showLabel?: boolean;
}

export default function ProgressBar({ percent, className, barClassName, showLabel = true }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, percent));
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className="flex-1 h-2.5 bg-forest/10 rounded-full overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all duration-500 ease-out', barClassName || 'bg-gradient-to-r from-sage to-forest')}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showLabel && <span className="text-xs font-medium text-stone/60 w-10 text-right">{Math.round(clamped)}%</span>}
    </div>
  );
}
