import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Mic, MicOff, Play, RotateCcw, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useProgressStore } from '@/stores/progressStore';
import ConfettiEffect from '@/components/effects/ConfettiEffect';
import { cn } from '@/lib/utils';

const sampleTexts = [
  { text: 'Hello, my name is John. Nice to meet you.', translation: '你好，我叫约翰。很高兴认识你。' },
  { text: 'Where is the train station, please?', translation: '请问火车站在哪里？' },
  { text: 'I would like to order a cup of coffee.', translation: '我想点一杯咖啡。' },
];

export default function LearnSpeaking() {
  const [index, setIndex] = useState(0);
  const [recording, setRecording] = useState(false);
  const [finished, setFinished] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const { updateChapterProgress, unlockAchievement } = useProgressStore();

  const current = sampleTexts[index];

  const toggleRecording = () => {
    setRecording(!recording);
    if (!recording) {
      setTimeout(() => setRecording(false), 3000);
    }
  };

  const handleNext = () => {
    if (index < sampleTexts.length - 1) {
      setIndex(index + 1);
      setRecording(false);
    } else {
      updateChapterProgress('en-a1-1', 5);
      unlockAchievement('a6');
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
            <h1 className="font-display text-2xl text-forest">口语跟读</h1>
            <p className="text-sm text-stone/60">第 {index + 1} / {sampleTexts.length} 句</p>
          </div>
        </div>

        <div className="h-2 bg-forest/10 rounded-full mb-10 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-honey to-coral rounded-full"
            initial={false}
            animate={{ width: `${((index + (finished ? 1 : 0)) / sampleTexts.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {!finished && current && (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="bg-white rounded-2xl shadow-card p-8 text-center">
              <span className="text-xs font-medium text-coral uppercase tracking-wider mb-4 block">原文</span>
              <p className="font-display text-2xl md:text-3xl text-forest mb-4 leading-relaxed">{current.text}</p>
              <p className="text-stone/60">{current.translation}</p>
            </div>

            {/* Waveform simulation */}
            <div className="bg-white rounded-2xl shadow-card p-8">
              <div className="flex items-center justify-center gap-1 h-16 mb-6">
                {Array.from({ length: 40 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-1 rounded-full bg-sage"
                    animate={
                      recording
                        ? { height: [8, Math.random() * 40 + 8, 8], opacity: [0.5, 1, 0.5] }
                        : { height: 8, opacity: 0.3 }
                    }
                    transition={recording ? { repeat: Infinity, duration: 0.5, delay: i * 0.02 } : { duration: 0.3 }}
                    style={{ height: 8 }}
                  />
                ))}
              </div>

              <div className="flex items-center justify-center gap-4">
                <button className="w-12 h-12 rounded-full bg-forest/5 flex items-center justify-center text-forest hover:bg-forest/10 transition-colors">
                  <Play className="w-5 h-5" />
                </button>
                <button
                  onClick={toggleRecording}
                  className={cn(
                    'w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300',
                    recording ? 'bg-red-500 text-white shadow-lg scale-110' : 'bg-coral text-white hover:shadow-lg hover:scale-105'
                  )}
                >
                  {recording ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                </button>
                <button
                  onClick={handleNext}
                  className="px-5 py-2.5 rounded-xl bg-forest text-white text-sm font-medium hover:bg-forest/90 transition-colors"
                >
                  下一句
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {finished && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 bg-white rounded-3xl shadow-card px-6"
          >
            <div className="w-20 h-20 rounded-full bg-honey/20 flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-8 h-8 text-amber-700" />
            </div>
            <h2 className="font-display text-2xl text-forest mb-3">练习完成！</h2>
            <p className="text-sm text-coral font-medium mb-8">解锁了「口语尝试」徽章！</p>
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
