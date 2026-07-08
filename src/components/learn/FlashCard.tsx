import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCw } from 'lucide-react';
import type { Vocabulary } from '@/types';
import { cn } from '@/lib/utils';

interface FlashCardProps {
  vocab: Vocabulary;
  onFeedback: (familiarity: 'known' | 'vague' | 'forgotten') => void;
}

export default function FlashCard({ vocab, onFeedback }: FlashCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-md mx-auto">
      <div className="relative w-full aspect-[4/3] perspective-1000" onClick={() => setFlipped(!flipped)}>
        <motion.div
          className="w-full h-full relative preserve-3d cursor-pointer"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 backface-hidden bg-white rounded-3xl shadow-card flex flex-col items-center justify-center p-8 border border-forest/5"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <span className="text-xs font-medium text-coral uppercase tracking-wider mb-4">单词</span>
            <h3 className="font-display text-4xl md:text-5xl text-forest text-center mb-3">{vocab.word}</h3>
            <p className="text-stone/60 text-lg">{vocab.reading}</p>
            <div className="absolute top-4 right-4">
              <RotateCw className="w-5 h-5 text-stone/30" />
            </div>
          </div>

          {/* Back */}
          <div
            className="absolute inset-0 backface-hidden bg-forest rounded-3xl shadow-card flex flex-col items-center justify-center p-8"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <span className="text-xs font-medium text-white/60 uppercase tracking-wider mb-4">释义</span>
            <h3 className="font-display text-3xl md:text-4xl text-white text-center mb-4">{vocab.meaning}</h3>
            <p className="text-white/80 text-center text-sm leading-relaxed">{vocab.exampleSentence}</p>
            <div className="absolute top-4 right-4">
              <RotateCw className="w-5 h-5 text-white/30" />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="flex gap-3 w-full">
        <button
          onClick={() => onFeedback('forgotten')}
          className={cn(
            'flex-1 py-3 rounded-xl font-medium text-sm transition-all duration-200',
            'bg-red-50 text-red-600 hover:bg-red-100 hover:-translate-y-0.5'
          )}
        >
          忘记
        </button>
        <button
          onClick={() => onFeedback('vague')}
          className={cn(
            'flex-1 py-3 rounded-xl font-medium text-sm transition-all duration-200',
            'bg-honey/30 text-amber-700 hover:bg-honey/50 hover:-translate-y-0.5'
          )}
        >
          模糊
        </button>
        <button
          onClick={() => onFeedback('known')}
          className={cn(
            'flex-1 py-3 rounded-xl font-medium text-sm transition-all duration-200',
            'bg-sage/20 text-forest hover:bg-sage/40 hover:-translate-y-0.5'
          )}
        >
          认识
        </button>
      </div>
    </div>
  );
}
