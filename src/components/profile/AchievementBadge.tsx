import { Rocket, BookOpen, Flame, Brain, Headphones, Mic, CalendarCheck, Library, Clock, MessageCircle, Globe, Trophy } from 'lucide-react';
import type { Achievement } from '@/types';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Rocket,
  BookOpen,
  Flame,
  Brain,
  Headphones,
  Mic,
  CalendarCheck,
  Library,
  Clock,
  MessageCircle,
  Globe,
  Trophy,
};

interface AchievementBadgeProps {
  achievement: Achievement;
}

export default function AchievementBadge({ achievement }: AchievementBadgeProps) {
  const Icon = iconMap[achievement.icon] || Rocket;

  return (
    <div
      className={cn(
        'group relative flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all duration-300',
        achievement.unlocked
          ? 'bg-white border-forest/10 hover:border-coral/30 hover:shadow-card'
          : 'bg-mist border-transparent opacity-60'
      )}
    >
      <div
        className={cn(
          'w-14 h-14 rounded-2xl flex items-center justify-center transition-colors',
          achievement.unlocked ? 'bg-coral/10 text-coral' : 'bg-stone/5 text-stone/30'
        )}
      >
        <Icon className="w-7 h-7" />
      </div>
      <div className="text-center">
        <h4 className={cn('text-sm font-bold', achievement.unlocked ? 'text-forest' : 'text-stone/40')}>
          {achievement.title}
        </h4>
        <p className="text-[11px] text-stone/50 mt-1 leading-tight">{achievement.description}</p>
      </div>

      {achievement.unlocked && achievement.unlockDate && (
        <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-sage" />
      )}

      {/* Tooltip */}
      <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
        <div className="bg-forest text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap shadow-elevated">
          {achievement.unlocked ? `已解锁 · ${achievement.unlockDate}` : `解锁条件：${achievement.condition}`}
        </div>
      </div>
    </div>
  );
}
