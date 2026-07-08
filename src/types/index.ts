export interface User {
  id: string;
  email: string;
  nickname: string;
  avatar: string;
  joinDate: string;
  dailyGoal: number;
}

export interface Course {
  id: string;
  language: 'en' | 'ja' | 'ko';
  level: string;
  title: string;
  description: string;
  coverImage: string;
  totalChapters: number;
  estimatedHours: number;
  color: string;
}

export interface Chapter {
  id: string;
  courseId: string;
  title: string;
  order: number;
  estimatedMinutes: number;
  isLocked: boolean;
}

export interface Progress {
  chapterId: string;
  completionPercent: number;
  lastStudyDate: string;
  studyMinutes: number;
}

export interface Vocabulary {
  id: string;
  chapterId: string;
  word: string;
  reading: string;
  meaning: string;
  exampleSentence: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Grammar {
  id: string;
  chapterId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Listening {
  id: string;
  chapterId: string;
  audioUrl: string;
  transcript: string;
  fillBlanks: { index: number; answer: string }[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  condition: string;
  unlocked: boolean;
  unlockDate?: string;
}

export interface Activity {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  type: 'study' | 'achievement' | 'discussion';
  content: string;
  timestamp: string;
  likes: number;
}

export interface LeaderboardUser {
  id: string;
  name: string;
  avatar: string;
  studyMinutes: number;
  vocabularyCount: number;
  streakDays: number;
  rankChange: number;
}

export interface DailyQuote {
  sentence: string;
  reading?: string;
  translation: string;
  language: 'en' | 'ja' | 'ko';
}
