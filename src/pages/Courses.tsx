import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, BookOpen, Lock, CheckCircle2, Play, GraduationCap, Brain, Headphones, Mic } from 'lucide-react';
import { courses, chapters } from '@/data/mockData';
import { useProgressStore } from '@/stores/progressStore';
import ProgressBar from '@/components/common/ProgressBar';
import { cn } from '@/lib/utils';

const langFilters = [
  { key: 'all', label: '全部' },
  { key: 'en', label: '英语' },
  { key: 'ja', label: '日语' },
  { key: 'ko', label: '韩语' },
];

export default function Courses() {
  const [searchParams] = useSearchParams();
  const initialLang = searchParams.get('lang') || 'all';
  const [activeLang, setActiveLang] = useState(initialLang);
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const { progress } = useProgressStore();

  const filteredCourses = useMemo(() => {
    if (activeLang === 'all') return courses;
    return courses.filter((c) => c.language === activeLang);
  }, [activeLang]);

  const courseChapters = useMemo(() => {
    if (!selectedCourse) return [];
    return chapters.filter((c) => c.courseId === selectedCourse).sort((a, b) => a.order - b.order);
  }, [selectedCourse]);

  const selectedCourseData = courses.find((c) => c.id === selectedCourse);

  return (
    <div className="min-h-screen pt-20 pb-24 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-display text-3xl md:text-4xl text-forest mb-2">课程中心</h1>
          <p className="text-stone/60">系统化分级课程，为你的语言学习保驾护航</p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {langFilters.map((filter) => (
            <button
              key={filter.key}
              onClick={() => { setActiveLang(filter.key); setSelectedCourse(null); }}
              className={cn(
                'px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 border-2',
                activeLang === filter.key
                  ? 'bg-forest text-white border-forest'
                  : 'bg-white text-stone/70 border-forest/10 hover:border-forest/30'
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Course List */}
          <div className={cn('space-y-4', selectedCourse ? 'lg:col-span-1' : 'lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6')}> 
            {filteredCourses.map((course, i) => {
              const courseProgress = progress[course.id + '-1'];
              const percent = courseProgress?.completionPercent || 0;
              return (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelectedCourse(selectedCourse === course.id ? null : course.id)}
                  className={cn(
                    'cursor-pointer overflow-hidden rounded-2xl border-2 transition-all duration-300',
                    selectedCourse === course.id
                      ? 'border-coral shadow-elevated'
                      : 'border-transparent bg-white shadow-card hover:shadow-elevated hover:-translate-y-1'
                  )}
                >
                  <div className="relative h-40 overflow-hidden">
                    <img src={course.coverImage} alt={course.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest/50 to-transparent" />
                    <div className="absolute bottom-3 left-4 text-white">
                      <span className="text-xs px-2 py-1 rounded-full bg-white/20 backdrop-blur-sm font-medium">
                        {course.level}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-forest text-lg mb-1">{course.title}</h3>
                    <p className="text-sm text-stone/60 mb-3 line-clamp-2">{course.description}</p>
                    <div className="flex items-center gap-4 text-xs text-stone/50 mb-3">
                      <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> {course.totalChapters} 章</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {course.estimatedHours} 小时</span>
                    </div>
                    <ProgressBar percent={percent} />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Chapter Detail */}
          {selectedCourse && selectedCourseData && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2"
            >
              <div className="bg-white rounded-2xl shadow-card p-6 md:p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="font-display text-2xl text-forest mb-2">{selectedCourseData.title}</h2>
                    <p className="text-stone/60 text-sm">{selectedCourseData.description}</p>
                  </div>
                  <button
                    onClick={() => setSelectedCourse(null)}
                    className="text-stone/40 hover:text-stone text-sm"
                  >
                    关闭
                  </button>
                </div>

                {/* Module shortcuts */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                  {[
                    { icon: GraduationCap, label: '单词', color: 'bg-sage/10 text-sage hover:bg-sage/20', link: '/learn/vocabulary' },
                    { icon: Brain, label: '语法', color: 'bg-coral/10 text-coral hover:bg-coral/20', link: '/learn/grammar' },
                    { icon: Mic, label: '口语', color: 'bg-honey/20 text-amber-700 hover:bg-honey/30', link: '/learn/speaking' },
                    { icon: Headphones, label: '听力', color: 'bg-forest/10 text-forest hover:bg-forest/20', link: '/learn/listening' },
                  ].map((mod) => (
                    <Link
                      key={mod.label}
                      to={mod.link}
                      className={cn('flex flex-col items-center gap-2 p-4 rounded-xl transition-colors border border-transparent hover:border-current/20', mod.color)}
                    >
                      <mod.icon className="w-6 h-6" />
                      <span className="text-xs font-medium">{mod.label}</span>
                    </Link>
                  ))}
                </div>

                <AnimatePresence>
                  <div className="space-y-3">
                    {courseChapters.map((chapter, idx) => {
                      const chapProgress = progress[chapter.id];
                      const completed = (chapProgress?.completionPercent || 0) >= 100;
                      const current = !completed && !chapter.isLocked;

                      return (
                        <motion.div
                          key={chapter.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className={cn(
                            'flex items-center gap-4 p-4 rounded-xl border-2 transition-all',
                            completed
                              ? 'bg-sage/5 border-sage/20'
                              : current
                                ? 'bg-coral/5 border-coral/30'
                                : chapter.isLocked
                                  ? 'bg-mist border-transparent opacity-60'
                                  : 'bg-white border-forest/10'
                          )}
                        >
                          <div
                            className={cn(
                              'w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0',
                              completed
                                ? 'bg-sage text-white'
                                : current
                                  ? 'bg-coral text-white'
                                  : 'bg-forest/10 text-forest/40'
                            )}
                          >
                            {completed ? <CheckCircle2 className="w-5 h-5" /> : <span className="text-sm font-bold">{chapter.order}</span>}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className={cn('font-bold text-sm', completed ? 'text-sage' : 'text-forest')}>{chapter.title}</h4>
                            <p className="text-xs text-stone/50">{chapter.estimatedMinutes} 分钟</p>
                          </div>
                          {!chapter.isLocked && (
                            <Link
                              to="/learn/vocabulary"
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-forest text-white text-xs font-medium hover:bg-forest/90 transition-colors"
                            >
                              <Play className="w-3 h-3" />
                              {completed ? '复习' : '学习'}
                            </Link>
                          )}
                          {chapter.isLocked && (
                            <Lock className="w-4 h-4 text-stone/30" />
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
