import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, BookOpen, Flame, Award, CalendarCheck, Play } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { useProgressStore } from '@/stores/progressStore';
import { achievements } from '@/data/mockData';
import LineChart from '@/components/charts/LineChart';
import RadarChart from '@/components/charts/RadarChart';
import AchievementBadge from '@/components/profile/AchievementBadge';
import CheckInCalendar from '@/components/profile/CheckInCalendar';
import { useToast } from '@/App';
import { cn } from '@/lib/utils';

const weekData = [30, 45, 20, 60, 35, 50, 40];
const weekLabels = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
const skillData = [65, 50, 70, 55, 60];
const skillLabels = ['听力', '口语', '阅读', '写作', '语法'];

export default function Profile() {
  const { user } = useAuthStore();
  const { totalStudyMinutes, streakDays, completedChapters, learnedVocabCount, checkIn } = useProgressStore();
  const { showToast } = useToast();

  const handleCheckIn = () => {
    checkIn();
    showToast(`打卡成功！连续学习 ${streakDays + 1} 天`, 'success');
  };

  const stats = [
    { icon: Clock, label: '总学习时长', value: `${Math.round(totalStudyMinutes / 60)}小时`, color: 'bg-sage/10 text-sage' },
    { icon: BookOpen, label: '已掌握词汇', value: `${learnedVocabCount}个`, color: 'bg-coral/10 text-coral' },
    { icon: Flame, label: '连续打卡', value: `${streakDays}天`, color: 'bg-honey/20 text-amber-700' },
    { icon: Award, label: '完成课程', value: `${completedChapters}章`, color: 'bg-forest/10 text-forest' },
  ];

  return (
    <div className="min-h-screen pt-20 pb-24 md:pb-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-card p-6 md:p-8 mb-6"
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <img src={user?.avatar} alt={user?.nickname} className="w-24 h-24 rounded-full object-cover border-4 border-cream shadow-soft" />
            <div className="text-center md:text-left flex-1">
              <h1 className="font-display text-2xl text-forest mb-1">{user?.nickname}</h1>
              <p className="text-sm text-stone/60 mb-3">加入于 {user?.joinDate}</p>
              <div className="flex items-center justify-center md:justify-start gap-3">
                <button
                  onClick={handleCheckIn}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-coral text-white text-sm font-medium hover:bg-coral/90 transition-colors"
                >
                  <CalendarCheck className="w-4 h-4" />
                  今日打卡
                </button>
                <span className="text-xs text-stone/50">每日目标：{user?.dailyGoal} 分钟</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl shadow-soft p-5 text-center"
            >
              <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3', stat.color)}>
                <stat.icon className="w-5 h-5" />
              </div>
              <p className="text-xl font-bold text-forest">{stat.value}</p>
              <p className="text-xs text-stone/50 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Today's Task */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-gradient-to-r from-forest to-sage rounded-2xl shadow-card p-6 mb-6 text-white"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs font-medium text-white/70 uppercase tracking-wider">今日推荐</span>
              <h3 className="font-display text-xl mt-1">继续英语入门 · 数字与时间</h3>
              <p className="text-sm text-white/70 mt-1">预计 35 分钟 · 进度 60%</p>
            </div>
            <Link to="/learn/vocabulary" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-forest font-medium text-sm hover:bg-white/90 transition-colors">
              <Play className="w-4 h-4" />
              继续学习
            </Link>
          </div>
        </motion.div>

        {/* Charts + Calendar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-card p-6 md:col-span-2"
          >
            <h3 className="font-bold text-forest mb-4">本周学习时长</h3>
            <LineChart data={weekData} labels={weekLabels} height={180} />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <CheckInCalendar streakDays={streakDays} />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-card p-6 mb-6"
        >
          <h3 className="font-bold text-forest mb-4">能力评估</h3>
          <div className="max-w-sm mx-auto">
            <RadarChart data={skillData} labels={skillLabels} size={260} />
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="font-display text-xl text-forest mb-4">成就徽章</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {achievements.map((achievement) => (
              <AchievementBadge key={achievement.id} achievement={achievement} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

