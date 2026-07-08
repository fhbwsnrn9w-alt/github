import { create } from 'zustand';
import type { Progress, Vocabulary } from '@/types';
import { achievements as mockAchievements } from '@/data/mockData';

interface ProgressState {
  progress: Record<string, Progress>;
  achievements: typeof mockAchievements;
  vocabProgress: Record<string, { familiarity: 'known' | 'vague' | 'forgotten'; reviewCount: number }>;
  totalStudyMinutes: number;
  streakDays: number;
  completedChapters: number;
  learnedVocabCount: number;
  updateChapterProgress: (chapterId: string, minutes: number) => void;
  updateVocabProgress: (wordId: string, familiarity: 'known' | 'vague' | 'forgotten') => void;
  unlockAchievement: (id: string) => void;
  checkIn: () => void;
}

const defaultProgress: Record<string, Progress> = {
  'en-a1-1': { chapterId: 'en-a1-1', completionPercent: 100, lastStudyDate: '2025-07-07', studyMinutes: 35 },
  'en-a1-2': { chapterId: 'en-a1-2', completionPercent: 60, lastStudyDate: '2025-07-08', studyMinutes: 20 },
  'ja-n5-1': { chapterId: 'ja-n5-1', completionPercent: 80, lastStudyDate: '2025-07-06', studyMinutes: 40 },
  'ja-n5-2': { chapterId: 'ja-n5-2', completionPercent: 30, lastStudyDate: '2025-07-08', studyMinutes: 15 },
  'ko-1-1': { chapterId: 'ko-1-1', completionPercent: 100, lastStudyDate: '2025-07-05', studyMinutes: 45 },
};

const defaultVocab: Record<string, { familiarity: 'known' | 'vague' | 'forgotten'; reviewCount: number }> = {
  v1: { familiarity: 'known', reviewCount: 3 },
  v2: { familiarity: 'known', reviewCount: 2 },
  v3: { familiarity: 'vague', reviewCount: 1 },
  v4: { familiarity: 'known', reviewCount: 2 },
  v5: { familiarity: 'known', reviewCount: 3 },
  v6: { familiarity: 'vague', reviewCount: 1 },
  v7: { familiarity: 'known', reviewCount: 2 },
  v8: { familiarity: 'forgotten', reviewCount: 1 },
  v9: { familiarity: 'known', reviewCount: 2 },
  v10: { familiarity: 'known', reviewCount: 1 },
};

function loadStoredData() {
  try {
    const stored = localStorage.getItem('progressData');
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }
  return {
    progress: defaultProgress,
    achievements: mockAchievements,
    vocabProgress: defaultVocab,
    totalStudyMinutes: 1240,
    streakDays: 12,
    completedChapters: 2,
    learnedVocabCount: 86,
  };
}

const initialData = loadStoredData();

export const useProgressStore = create<ProgressState>((set, get) => ({
  ...initialData,

  updateChapterProgress: (chapterId: string, minutes: number) => {
    set((state) => {
      const existing = state.progress[chapterId];
      const newPercent = Math.min(100, (existing?.completionPercent || 0) + 15);
      const newProgress: Progress = {
        chapterId,
        completionPercent: newPercent,
        lastStudyDate: new Date().toISOString().split('T')[0],
        studyMinutes: (existing?.studyMinutes || 0) + minutes,
      };
      const updated = { ...state.progress, [chapterId]: newProgress };
      const completed = Object.values(updated).filter((p) => p.completionPercent >= 100).length;
      const totalMins = state.totalStudyMinutes + minutes;
      const newState = {
        ...state,
        progress: updated,
        totalStudyMinutes: totalMins,
        completedChapters: completed,
      };
      localStorage.setItem('progressData', JSON.stringify(newState));
      return newState;
    });
  },

  updateVocabProgress: (wordId: string, familiarity: 'known' | 'vague' | 'forgotten') => {
    set((state) => {
      const existing = state.vocabProgress[wordId];
      const updated = {
        ...state.vocabProgress,
        [wordId]: {
          familiarity,
          reviewCount: (existing?.reviewCount || 0) + 1,
        },
      };
      const learned = Object.values(updated).filter((v) => v.familiarity === 'known').length;
      const newState = { ...state, vocabProgress: updated, learnedVocabCount: learned };
      localStorage.setItem('progressData', JSON.stringify(newState));
      return newState;
    });
  },

  unlockAchievement: (id: string) => {
    set((state) => {
      const updated = state.achievements.map((a) =>
        a.id === id ? { ...a, unlocked: true, unlockDate: new Date().toISOString().split('T')[0] } : a
      );
      const newState = { ...state, achievements: updated };
      localStorage.setItem('progressData', JSON.stringify(newState));
      return newState;
    });
  },

  checkIn: () => {
    set((state) => {
      const newState = { ...state, streakDays: state.streakDays + 1 };
      localStorage.setItem('progressData', JSON.stringify(newState));
      return newState;
    });
  },
}));
