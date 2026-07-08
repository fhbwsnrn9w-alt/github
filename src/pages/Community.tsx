import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Flame, Clock, MessageCircle, Send, User } from 'lucide-react';
import { activities as mockActivities, leaderboard } from '@/data/mockData';
import ActivityCard from '@/components/community/ActivityCard';
import LeaderboardItem from '@/components/community/LeaderboardItem';
import { useAuthStore } from '@/stores/authStore';
import { useToast } from '@/App';
import { cn } from '@/lib/utils';
import type { Activity } from '@/types';

type Tab = 'feed' | 'leaderboard';
type SortKey = 'studyMinutes' | 'vocabularyCount' | 'streakDays';

export default function Community() {
  const [tab, setTab] = useState<Tab>('feed');
  const [sortBy, setSortBy] = useState<SortKey>('studyMinutes');
  const [activities, setActivities] = useState<Activity[]>(mockActivities);
  const [newPost, setNewPost] = useState('');
  const { user, isLoggedIn } = useAuthStore();
  const { showToast } = useToast();

  const sortedLeaderboard = [...leaderboard].sort((a, b) => b[sortBy] - a[sortBy]);

  const handlePost = () => {
    if (!newPost.trim() || !user) return;
    const post: Activity = {
      id: `act-${Date.now()}`,
      userId: user.id,
      userName: user.nickname,
      userAvatar: user.avatar,
      type: 'discussion',
      content: newPost.trim(),
      timestamp: new Date().toISOString(),
      likes: 0,
    };
    setActivities([post, ...activities]);
    setNewPost('');
    showToast('动态发布成功！', 'success');
  };

  const sortOptions: { key: SortKey; label: string }[] = [
    { key: 'studyMinutes', label: '学习时长' },
    { key: 'vocabularyCount', label: '词汇量' },
    { key: 'streakDays', label: '连续天数' },
  ];

  return (
    <div className="min-h-screen pt-20 pb-24 md:pb-8 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-display text-3xl md:text-4xl text-forest mb-2">社区</h1>
          <p className="text-stone/60">与全球学习者一起交流、分享、进步</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-8 border-b border-forest/10 pb-1">
          <button
            onClick={() => setTab('feed')}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 -mb-0.5',
              tab === 'feed'
                ? 'border-coral text-coral'
                : 'border-transparent text-stone/60 hover:text-forest'
            )}
          >
            <MessageCircle className="w-4 h-4" />
            动态
          </button>
          <button
            onClick={() => setTab('leaderboard')}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 -mb-0.5',
              tab === 'leaderboard'
                ? 'border-coral text-coral'
                : 'border-transparent text-stone/60 hover:text-forest'
            )}
          >
            <Trophy className="w-4 h-4" />
            排行榜
          </button>
        </div>

        {tab === 'feed' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            {isLoggedIn && (
              <div className="bg-white rounded-2xl shadow-soft p-4">
                <div className="flex items-start gap-3">
                  <img src={user?.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                  <div className="flex-1">
                    <textarea
                      value={newPost}
                      onChange={(e) => setNewPost(e.target.value)}
                      placeholder="分享你的学习心得..."
                      className="w-full p-3 rounded-xl border-2 border-forest/10 focus:border-coral focus:outline-none resize-none text-sm min-h-[80px]"
                    />
                    <div className="flex justify-end mt-2">
                      <button
                        onClick={handlePost}
                        disabled={!newPost.trim()}
                        className={cn(
                          'inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all',
                          newPost.trim()
                            ? 'bg-forest text-white hover:bg-forest/90'
                            : 'bg-forest/10 text-forest/40 cursor-not-allowed'
                        )}
                      >
                        <Send className="w-4 h-4" />
                        发布
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {!isLoggedIn && (
              <div className="bg-white rounded-2xl shadow-soft p-6 text-center">
                <User className="w-8 h-8 text-stone/30 mx-auto mb-2" />
                <p className="text-sm text-stone/60">登录后即可发布动态与参与讨论</p>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activities.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </div>
          </motion.div>
        )}

        {tab === 'leaderboard' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Top 3 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {sortedLeaderboard.slice(0, 3).map((user, i) => (
                <motion.div
                  key={user.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={cn(
                    'bg-white rounded-2xl p-6 text-center shadow-card',
                    i === 0 && 'border-2 border-amber-400/30 md:-mt-2'
                  )}
                >
                  <div className={cn(
                    'w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 font-display text-xl font-bold',
                    i === 0 ? 'bg-amber-400 text-white' : i === 1 ? 'bg-stone/20 text-stone' : 'bg-amber-700/20 text-amber-700'
                  )}>
                    {i + 1}
                  </div>
                  <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full object-cover mx-auto mb-3" />
                  <h3 className="font-bold text-forest">{user.name}</h3>
                  <div className="flex items-center justify-center gap-4 mt-3 text-xs text-stone/60">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {Math.round(user.studyMinutes / 60)}h</span>
                    <span className="flex items-center gap-1"><Flame className="w-3 h-3" /> {user.streakDays}天</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-stone/60">排序：</span>
              {sortOptions.map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => setSortBy(opt.key)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors',
                    sortBy === opt.key ? 'bg-forest text-white' : 'bg-forest/5 text-forest hover:bg-forest/10'
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* List */}
            <div className="space-y-2">
              {sortedLeaderboard.slice(3).map((user, i) => (
                <LeaderboardItem key={user.id} user={user} rank={i + 4} />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
