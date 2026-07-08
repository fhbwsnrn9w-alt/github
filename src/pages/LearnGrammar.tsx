import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Trophy, Brain, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { grammars, chapters } from '@/data/mockData';
import { useProgressStore } from '@/stores/progressStore';
import GrammarQuiz from '@/components/learn/GrammarQuiz';
import ConfettiEffect from '@/components/effects/ConfettiEffect';
import { cn } from '@/lib/utils';

export default function LearnGrammar() {
  const [chapterId, setChapterId] = useState<string>('en-a1-1');
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const { updateChapterProgress, unlockAchievement } = useProgressStore();

  const filteredGrammars = useMemo(() => grammars.filter((g) => g.chapterId === chapterId), [chapterId]);
  const currentGrammar = filteredGrammars[index];
  const availableChapters = chapters.filter((c) => !c.isLocked);

  const handleNext = (isCorrect: boolean) => {
    if (currentGrammar) {
      setResults((prev) => ({ ...prev, [currentGrammar.id]: isCorrect }));
      if (isCorrect) setCorrectCount((c) => c + 1);
    }
    if (index < filteredGrammars.length - 1) {
      setIndex(index + 1);
    } else {
      updateChapterProgress(chapterId, 5);
      unlockAchievement('a4');
      setShowConfetti(true);
      setFinished(true);
    }
  };

  const switchChapter = (id: string) => {
    setChapterId(id);
    setIndex(0);
    setFinished(false);
    setCorrectCount(0);
    setResults({});
  };

  const handleRestart = () => {
    setIndex(0);
    setFinished(false);
    setCorrectCount(0);
    setResults({});
  };

  return (
    <div className="min-h-screen pt-20 pb-24 md:pb-8 px-4">
      <ConfettiEffect active={showConfetti} onComplete={() => setShowConfetti(false)} />
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Link to="/courses" className="p-2 rounded-lg hover:bg-forest/5 transition-colors">
            <ArrowLeft className="w-5 h-5 text-forest" />
          </Link>
          <div>
            <h1 className="font-display text-2xl text-forest">语法练习</h1>
            <p className="text-sm text-stone/60">第 {index + 1} / {filteredGrammars.length} 题</p>
          </div>
        </div>

        {/* Chapter selector */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          <Brain className="w-4 h-4 text-stone/40 flex-shrink-0" />
          {availableChapters.map((ch) => (
            <button
              key={ch.id}
              onClick={() => switchChapter(ch.id)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors border',
                chapterId === ch.id
                  ? 'bg-coral text-white border-coral'
                  : 'bg-white text-stone/70 border-forest/10 hover:border-forest/30'
              )}
            >
              {ch.title}
            </button>
          ))}
        </div>

        <div className="h-2 bg-forest/10 rounded-full mb-10 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-coral to-honey rounded-full"
            initial={false}
            animate={{ width: `${((index + (finished ? 1 : 0)) / Math.max(1, filteredGrammars.length)) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {!finished && currentGrammar ? (
          <motion.div
            key={currentGrammar.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <GrammarQuiz
              grammar={currentGrammar}
              onNext={(isCorrect: boolean) => handleNext(isCorrect)}
            />
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl shadow-card px-6 py-10"
          >
            <div className="text-center mb-8">
              <div className="w-20 h-20 rounded-full bg-coral/10 flex items-center justify-center mx-auto mb-6">
                <Trophy className="w-8 h-8 text-coral" />
              </div>
              <h2 className="font-display text-2xl text-forest mb-3">练习完成！</h2>
              <p className="text-stone/60 mb-2">你答对了 {correctCount} / {filteredGrammars.length} 题</p>
              <p className="text-sm text-coral font-medium mb-6">解锁了「语法达人」徽章！</p>
            </div>

            {/* Result review */}
            <div className="max-w-md mx-auto mb-8 space-y-2">
              {filteredGrammars.map((g, i) => {
                const isCorrect = results[g.id];
                return (
                  <div key={g.id} className={cn('flex items-center gap-3 p-3 rounded-xl text-sm', isCorrect ? 'bg-green-50' : 'bg-red-50')}>
                    <span className={cn('w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0', isCorrect ? 'bg-green-500 text-white' : 'bg-red-400 text-white')}>
                      {isCorrect ? '✓' : '×'}
                    </span>
                    <span className="flex-1 text-stone/80 truncate">{g.question}</span>
                    <span className={cn('text-xs font-medium', isCorrect ? 'text-green-600' : 'text-red-500')}>{isCorrect ? '正确' : '错误'}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-center gap-3">
              <button onClick={handleRestart} className="btn-primary inline-flex items-center gap-2">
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
