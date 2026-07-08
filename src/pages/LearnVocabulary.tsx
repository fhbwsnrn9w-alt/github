import { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, RotateCcw, Sparkles, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { vocabularies, chapters } from '@/data/mockData';
import { useProgressStore } from '@/stores/progressStore';
import FlashCard from '@/components/learn/FlashCard';
import ConfettiEffect from '@/components/effects/ConfettiEffect';
import { cn } from '@/lib/utils';

export default function LearnVocabulary() {
  const [chapterId, setChapterId] = useState<string>('en-a1-1');
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [sessionResults, setSessionResults] = useState<{ known: number; vague: number; forgotten: number }>({ known: 0, vague: 0, forgotten: 0 });
  const { updateVocabProgress, updateChapterProgress } = useProgressStore();

  const filteredVocabs = useMemo(() => vocabularies.filter((v) => v.chapterId === chapterId), [chapterId]);
  const currentVocab = filteredVocabs[index];

  const availableChapters = chapters.filter((c) => !c.isLocked);

  const handleFeedback = useCallback((familiarity: 'known' | 'vague' | 'forgotten') => {
    if (currentVocab) {
      updateVocabProgress(currentVocab.id, familiarity);
    }
    setSessionResults((prev) => ({ ...prev, [familiarity]: prev[familiarity] + 1 }));
    if (index < filteredVocabs.length - 1) {
      setIndex(index + 1);
    } else {
      updateChapterProgress(chapterId, 5);
      setShowConfetti(true);
      setFinished(true);
    }
  }, [index, currentVocab, filteredVocabs.length, chapterId, updateVocabProgress, updateChapterProgress]);

  const handleRestart = () => {
    setIndex(0);
    setFinished(false);
    setSessionResults({ known: 0, vague: 0, forgotten: 0 });
  };

  const switchChapter = (id: string) => {
    setChapterId(id);
    setIndex(0);
    setFinished(false);
    setSessionResults({ known: 0, vague: 0, forgotten: 0 });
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
            <h1 className="font-display text-2xl text-forest">单词记忆</h1>
            <p className="text-sm text-stone/60">第 {index + 1} / {filteredVocabs.length} 个</p>
          </div>
        </div>

        {/* Chapter selector */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          <BookOpen className="w-4 h-4 text-stone/40 flex-shrink-0" />
          {availableChapters.map((ch) => (
            <button
              key={ch.id}
              onClick={() => switchChapter(ch.id)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors border',
                chapterId === ch.id
                  ? 'bg-forest text-white border-forest'
                  : 'bg-white text-stone/70 border-forest/10 hover:border-forest/30'
              )}
            >
              {ch.title}
            </button>
          ))}
        </div>

        {/* Progress */}
        <div className="h-2 bg-forest/10 rounded-full mb-10 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-sage to-forest rounded-full"
            initial={false}
            animate={{ width: `${((index + (finished ? 1 : 0)) / Math.max(1, filteredVocabs.length)) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        <AnimatePresence mode="wait">
          {!finished && currentVocab ? (
            <motion.div
              key={currentVocab.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <FlashCard vocab={currentVocab} onFeedback={handleFeedback} />
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl shadow-card px-6 py-10"
            >
              <div className="text-center mb-8">
                <div className="w-20 h-20 rounded-full bg-coral/10 flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="w-8 h-8 text-coral" />
                </div>
                <h2 className="font-display text-2xl text-forest mb-3">练习完成！</h2>
                <p className="text-stone/60 mb-2">你已经完成了本组单词的记忆练习</p>
                <p className="text-sm text-coral font-medium mb-6">解锁了「词汇新手」徽章！</p>
              </div>

              {/* Stats */}
              <div className="max-w-sm mx-auto mb-8 grid grid-cols-3 gap-3">
                <div className="bg-sage/10 rounded-xl p-3 text-center">
                  <p className="text-xl font-bold text-sage">{sessionResults.known}</p>
                  <p className="text-xs text-stone/60">认识</p>
                </div>
                <div className="bg-honey/20 rounded-xl p-3 text-center">
                  <p className="text-xl font-bold text-amber-700">{sessionResults.vague}</p>
                  <p className="text-xs text-stone/60">模糊</p>
                </div>
                <div className="bg-red-50 rounded-xl p-3 text-center">
                  <p className="text-xl font-bold text-red-500">{sessionResults.forgotten}</p>
                  <p className="text-xs text-stone/60">忘记</p>
                </div>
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
        </AnimatePresence>
      </div>
    </div>
  );
}
