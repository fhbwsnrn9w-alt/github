import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import type { Grammar } from '@/types';
import { cn } from '@/lib/utils';

interface GrammarQuizProps {
  grammar: Grammar;
  onNext: (isCorrect: boolean) => void;
}

export default function GrammarQuiz({ grammar, onNext }: GrammarQuizProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (index: number) => {
    if (submitted) return;
    setSelected(index);
  };

  const handleSubmit = () => {
    if (selected === null) return;
    setSubmitted(true);
  };

  const isCorrect = selected === grammar.correctIndex;

  const handleNext = () => {
    setSelected(null);
    setSubmitted(false);
    onNext(isCorrect);
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="bg-white rounded-2xl shadow-card p-6 md:p-8 mb-6">
        <span className="text-xs font-medium text-coral uppercase tracking-wider mb-4 block">语法练习</span>
        <h3 className="text-xl md:text-2xl text-forest font-display mb-8">{grammar.question}</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {grammar.options.map((option, index) => {
            const status = submitted
              ? index === grammar.correctIndex
                ? 'correct'
                : index === selected
                  ? 'wrong'
                  : 'neutral'
              : selected === index
                ? 'selected'
                : 'neutral';

            return (
              <button
                key={index}
                onClick={() => handleSelect(index)}
                className={cn(
                  'relative p-4 rounded-xl border-2 text-left font-medium transition-all duration-200',
                  status === 'neutral' && 'border-forest/10 hover:border-forest/30 bg-white',
                  status === 'selected' && 'border-forest bg-forest/5',
                  status === 'correct' && 'border-green-500 bg-green-50 text-green-700',
                  status === 'wrong' && 'border-red-400 bg-red-50 text-red-700'
                )}
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-forest/10 text-forest text-xs font-bold mr-2">
                  {String.fromCharCode(65 + index)}
                </span>
                {option}
                {status === 'correct' && <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-green-500" />}
                {status === 'wrong' && <XCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-red-400" />}
              </button>
            );
          })}
        </div>

        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={selected === null}
            className={cn(
              'mt-6 w-full py-3 rounded-xl font-medium transition-all duration-200',
              selected !== null
                ? 'btn-primary'
                : 'bg-forest/10 text-forest/40 cursor-not-allowed'
            )}
          >
            提交答案
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="mt-6 w-full py-3 rounded-xl font-medium btn-primary flex items-center justify-center gap-2"
          >
            下一题
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={cn(
              'rounded-2xl p-6',
              isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
            )}
          >
            <div className="flex items-center gap-2 mb-2">
              {isCorrect ? (
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              ) : (
                <XCircle className="w-5 h-5 text-red-500" />
              )}
              <span className={cn('font-bold', isCorrect ? 'text-green-700' : 'text-red-700')}>
                {isCorrect ? '回答正确！' : '回答错误'}
              </span>
            </div>
            <p className="text-stone/80 text-sm leading-relaxed">{grammar.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
