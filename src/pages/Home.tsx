import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Globe, MessageCircle, Volume2, Heart, ArrowRight, ChevronRight } from 'lucide-react';
import { courses, activities, dailyQuote } from '@/data/mockData';
import ActivityCard from '@/components/community/ActivityCard';
import { cn } from '@/lib/utils';

const languageMeta = {
  en: { name: '英语', flag: '🇬🇧', courses: 6 },
  ja: { name: '日语', flag: '🇯🇵', courses: 5 },
  ko: { name: '韩语', flag: '🇰🇷', courses: 4 },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

export default function Home() {
  const uniqueLangs = ['en', 'ja', 'ko'] as const;

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-cream to-sage/10" />
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-coral/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sage/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-forest/5 border border-forest/10 text-forest text-sm font-medium mb-6">
              <Globe className="w-4 h-4" />
              支持英语 · 日语 · 韩语
            </motion.div>
            <motion.h1 variants={itemVariants} className="font-display text-5xl md:text-6xl lg:text-7xl text-forest leading-tight mb-6">
              探索语言的
              <br />
              <span className="text-coral">无限可能</span>
            </motion.h1>
            <motion.p variants={itemVariants} className="text-lg md:text-xl text-stone/70 mb-8 leading-relaxed">
              沉浸式多语种学习平台，通过分级课程、互动练习与社区激励，让每一次学习都充满乐趣与成就感。
            </motion.p>
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <Link to="/courses" className="btn-primary inline-flex items-center gap-2">
                开始学习
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/community" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-forest/20 text-forest font-medium hover:bg-forest/5 transition-all">
                加入社区
                <MessageCircle className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Language Cards */}
      <section className="section-padding bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl text-forest mb-3">选择你的学习语言</h2>
            <p className="text-stone/60">系统化分级课程，从零基础到精通</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {uniqueLangs.map((lang) => {
              const meta = languageMeta[lang];
              const langCourses = courses.filter((c) => c.language === lang);
              return (
                <motion.div
                  key={lang}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: lang === 'en' ? 0 : lang === 'ja' ? 0.1 : 0.2 }}
                >
                  <Link to={`/courses?lang=${lang}`} className="card block overflow-hidden group">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={langCourses[0]?.coverImage}
                        alt={meta.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-forest/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 text-white">
                        <span className="text-3xl mr-2">{meta.flag}</span>
                        <span className="font-display text-2xl font-bold">{meta.name}</span>
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-stone/60">{meta.courses} 个级别</span>
                        <span className="text-xs px-2 py-1 rounded-full bg-sage/10 text-sage font-medium">
                          {langCourses.reduce((sum, c) => sum + c.estimatedHours, 0)}+ 小时
                        </span>
                      </div>
                      <div className="flex items-center text-coral text-sm font-medium">
                        查看课程 <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Daily Quote */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-card p-8 md:p-12 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sage via-coral to-honey" />
            <Volume2 className="w-8 h-8 text-coral/40 mx-auto mb-6" />
            <blockquote className="font-display text-2xl md:text-3xl text-forest mb-4 leading-relaxed">
              "{dailyQuote.sentence}"
            </blockquote>
            <p className="text-stone/60 mb-6">{dailyQuote.translation}</p>
            <div className="flex items-center justify-center gap-4">
              <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-forest/5 text-forest text-sm font-medium hover:bg-forest/10 transition-colors">
                <Volume2 className="w-4 h-4" />
                播放音频
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-coral/5 text-coral text-sm font-medium hover:bg-coral/10 transition-colors">
                <Heart className="w-4 h-4" />
                收藏
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Learning Path */}
      <section className="section-padding bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl text-forest mb-3">你的学习路径</h2>
            <p className="text-stone/60">从入门到精通，每一步都有迹可循</p>
          </motion.div>

          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-forest/10 -translate-y-1/2" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
              {[
                { step: '01', title: '入门基础', desc: '掌握字母、发音与基础词汇', color: 'bg-sage', status: '已完成' },
                { step: '02', title: '日常交流', desc: '能进行简单对话与表达', color: 'bg-honey', status: '进行中' },
                { step: '03', title: '进阶提升', desc: '阅读文章、观看影视作品', color: 'bg-coral', status: '待解锁' },
                { step: '04', title: '流利精通', desc: '自如运用、深入文化理解', color: 'bg-forest', status: '待解锁' },
              ].map((item, i) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="text-center"
                >
                  <div className={cn('w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-display text-xl font-bold shadow-card', item.color)}>
                    {item.step}
                  </div>
                  <h3 className="font-bold text-forest mb-1">{item.title}</h3>
                  <p className="text-sm text-stone/60 mb-2">{item.desc}</p>
                  <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', item.status === '已完成' ? 'bg-sage/10 text-sage' : item.status === '进行中' ? 'bg-coral/10 text-coral' : 'bg-stone/5 text-stone/40')}>
                    {item.status}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl text-forest mb-3">互动式学习体验</h2>
            <p className="text-stone/60">多种练习模式，全面提升语言能力</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: BookOpen, title: '单词记忆', desc: '闪卡翻转与间隔重复', color: 'bg-sage/10 text-sage', link: '/learn/vocabulary' },
              { icon: BookOpen, title: '语法练习', desc: '选择题与即时反馈', color: 'bg-coral/10 text-coral', link: '/learn/grammar' },
              { icon: Volume2, title: '口语跟读', desc: '录音模拟与波形对比', color: 'bg-honey/20 text-amber-700', link: '/learn/speaking' },
              { icon: Volume2, title: '听力训练', desc: '多语速播放与听写', color: 'bg-forest/10 text-forest', link: '/learn/listening' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={item.link} className="card block p-6 text-center group">
                  <div className={cn('w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4', item.color)}>
                    <item.icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-bold text-forest mb-2">{item.title}</h3>
                  <p className="text-sm text-stone/60">{item.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Preview */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-8"
          >
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-forest mb-2">社区动态</h2>
              <p className="text-stone/60">与全球学习者一起进步</p>
            </div>
            <Link to="/community" className="hidden md:inline-flex items-center gap-2 text-coral font-medium hover:underline">
              查看全部 <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activities.slice(0, 6).map((activity, i) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <ActivityCard activity={activity} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

