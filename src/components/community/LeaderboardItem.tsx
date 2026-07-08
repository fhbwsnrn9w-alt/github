import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { LeaderboardUser } from '@/types';
import { cn } from '@/lib/utils';

interface LeaderboardItemProps {
  user: LeaderboardUser;
  rank: number;
  highlight?: boolean;
}

export default function LeaderboardItem({ user, rank, highlight }: LeaderboardItemProps) {
  const RankIcon = user.rankChange > 0 ? TrendingUp : user.rankChange < 0 ? TrendingDown : Minus;
  const rankColor = rank === 1 ? 'text-amber-500' : rank === 2 ? 'text-stone/60' : rank === 3 ? 'text-amber-700' : 'text-stone/40';

  return (
    <div
      className={cn(
        'flex items-center gap-4 p-4 rounded-2xl transition-all duration-200',
        highlight ? 'bg-coral/5 border border-coral/20' : 'bg-white hover:bg-forest/[0.02]'
      )}
    >
      <div className={cn('w-8 text-center font-display text-lg font-bold', rankColor)}>
        {rank}
      </div>
      <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-bold text-forest truncate">{user.name}</h4>
        <p className="text-[11px] text-stone/50">
          {Math.round(user.studyMinutes / 60)} 小时 · {user.vocabularyCount} 词
        </p>
      </div>
      <div className="flex items-center gap-1">
        <RankIcon className={cn('w-4 h-4', user.rankChange > 0 ? 'text-green-500' : user.rankChange < 0 ? 'text-red-400' : 'text-stone/30')} />
        <span className="text-xs font-medium text-stone/60">{user.streakDays} 天</span>
      </div>
    </div>
  );
}
