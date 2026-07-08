import { Heart, MessageCircle, Award, BookOpen, HelpCircle } from 'lucide-react';
import { useState } from 'react';
import type { Activity } from '@/types';
import { cn } from '@/lib/utils';

const typeConfig = {
  study: { icon: BookOpen, color: 'bg-sage/10 text-sage', label: '学习' },
  achievement: { icon: Award, color: 'bg-coral/10 text-coral', label: '成就' },
  discussion: { icon: HelpCircle, color: 'bg-honey/20 text-amber-700', label: '讨论' },
};

interface ActivityCardProps {
  activity: Activity;
}

export default function ActivityCard({ activity }: ActivityCardProps) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(activity.likes);
  const config = typeConfig[activity.type];
  const Icon = config.icon;

  const handleLike = () => {
    if (liked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setLiked(!liked);
  };

  const timeText = new Date(activity.timestamp).toLocaleDateString('zh-CN', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="bg-white rounded-2xl p-5 shadow-soft hover:shadow-card transition-shadow duration-300">
      <div className="flex items-start gap-3">
        <img src={activity.userAvatar} alt={activity.userName} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-bold text-forest text-sm">{activity.userName}</span>
            <span className={cn('text-[10px] px-2 py-0.5 rounded-full font-medium', config.color)}>
              {config.label}
            </span>
            <span className="text-[11px] text-stone/40 ml-auto">{timeText}</span>
          </div>
          <p className="text-sm text-stone/80 leading-relaxed">{activity.content}</p>
          <div className="flex items-center gap-4 mt-3">
            <button
              onClick={handleLike}
              className={cn(
                'flex items-center gap-1.5 text-xs font-medium transition-colors',
                liked ? 'text-coral' : 'text-stone/40 hover:text-coral'
              )}
            >
              <Heart className={cn('w-4 h-4', liked && 'fill-coral')} />
              {likes}
            </button>
            <button className="flex items-center gap-1.5 text-xs font-medium text-stone/40 hover:text-forest transition-colors">
              <MessageCircle className="w-4 h-4" />
              评论
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
