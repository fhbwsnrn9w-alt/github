import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Play, Pause, RotateCcw, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { listenings } from '@/data/mockData';
import { useProgressStore } from '@/stores/progressStore';
import ConfettiEffect from '@/components/effects/ConfettiEffect';
import { cn } from '@/lib/utils';

export default function LearnListening() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [input, setInput] = useState('');
  const [finished, setFinished] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const { updateChapterProgress, unlockAchievement } = useProgressStore();

  const current = listenings[index];
  const words = current?.transcript.split(' ') || [];

  const togglePlay = () => setPlaying(!playing);

  const handleSubmit = () => {
    if (index < listenings.length - 1) {
      setIndex(index + 1);
      setInput('');
      setPlaying(false);
    } else {
      updateChapterProgress('en-a1-1', 5);
      unlockAchievement('a5');
      setShowConfetti(true);
      setFinished(true);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-24 md:pb-8 px-4">
      <ConfettiEffect active={showConfetti} onComplete={() => setShowConfetti(false)} />
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/courses" className="p-2 rounded-lg hover:bg-forest/5 transition-colors">
            <ArrowLeft className="w-5 h-5 text-forest" />
          </Link>
          <div>
            <h1 className="font-display text-2xl text-forest">听力训练</h1>
            <p className="text-sm text-stone/60">第 {index + 1} / {listenings.length} 段</p>
          </div>
        </div>

        <div className="h-2 bg-forest/10 rounded-full mb-10 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-forest to-sage rounded-full"
            initial={false}
            animate={{ width: `${((index + (finished ? 1 : 0)) / listenings.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {!finished && current && (
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Player */}
            <div className="bg-white rounded-2xl shadow-card p-6">
              <div className="flex items-center gap-4 mb-4">
                <button
                  onClick={togglePlay}
                  className={cn(
                    'w-14 h-14 rounded-full flex items-center justify-center transition-all',
                    playing ? 'bg-coral text-white' : 'bg-forest text-white hover:shadow-lg'
                  )}
                >
                  {playing ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
                </button>
                <div className="flex-1">
                  <div className="h-2 bg-forest/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-coral rounded-full"
                      animate={playing ? { width: ['0%', '100%'] } : { width: '0%' }}
                      transition={playing ? { duration: 8, ease: 'linear' } : { duration: 0.3 }}
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2">
                {[0.75, 1, 1.25].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSpeed(s)}
                    className={cn(
                      'px-3 py-1 rounded-lg text-xs font-medium transition-colors',
                      speed === s ? 'bg-forest text-white' : 'bg-forest/5 text-forest hover:bg-forest/10'
                    )}
                  >
                    {s}x
                  </button>
                ))}
              </div>
            </div>

            {/* Transcript with blanks */}
            <div className="bg-white rounded-2xl shadow-card p-6 md:p-8">
              <span className="text-xs font-medium text-coral uppercase tracking-wider mb-4 block">听写</span>
              <div className="flex flex-wrap gap-2 mb-6 text-lg text-forest leading-relaxed">
                {words.map((word, i) => {
                  const blank = current.fillBlanks.find((b) => b.index === i);
                  if (blank) {
                    return (
                      <input
                        key={i}
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="?"
                        className="w-24 px-2 py-1 rounded-lg border-2 border-coral/30 focus:border-coral focus:outline-none text-center text-sm"
                      />
                    );
                  }
                  return <span key={i}>{word}</span>;
                })}
              </div>
              <button
                onClick={handleSubmit}
                className="w-full btn-primary"
              >
                提交答案
              </button>
            </div>
          </motion.div>
        )}

        {finished && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 bg-white rounded-3xl shadow-card px-6"
          >
            <div className="w-20 h-20 rounded-full bg-forest/10 flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-8 h-8 text-forest" />
            </div>
            <h2 className="font-display text-2xl text-forest mb-3">练习完成！</h2>
            <p className="text-sm text-coral font-medium mb-8">解锁了「听力初探」徽章！</p>
            <div className="flex items-center justify-center gap-3">
              <button onClick={() => { setIndex(0); setFinished(false); }} className="btn-primary inline-flex items-center gap-2">
                <RotateCcw className="w-4 h-4" />
                再来一组
              </button>
              <Link to="/profile" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-forest/20 text-forest font-medium hover:bg-forest/5 transition-all">
                查看成就
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
