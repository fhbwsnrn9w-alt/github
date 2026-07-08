import { create } from 'zustand';
import type { User } from '@/types';
import { demoUser } from '@/data/mockData';

interface AuthState {
  isLoggedIn: boolean;
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (email: string, nickname: string, password: string) => boolean;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => {
  const stored = localStorage.getItem('auth');
  const initial = stored ? JSON.parse(stored) : { isLoggedIn: true, user: demoUser };

  return {
    isLoggedIn: initial.isLoggedIn,
    user: initial.user,
    login: (email: string, password: string) => {
      if (email && password.length >= 6) {
        const user = { ...demoUser, email };
        const state = { isLoggedIn: true, user };
        localStorage.setItem('auth', JSON.stringify(state));
        set(state);
        return true;
      }
      return false;
    },
    register: (email: string, nickname: string, password: string) => {
      if (email && nickname && password.length >= 6) {
        const user = { ...demoUser, email, nickname };
        const state = { isLoggedIn: true, user };
        localStorage.setItem('auth', JSON.stringify(state));
        set(state);
        return true;
      }
      return false;
    },
    logout: () => {
      localStorage.removeItem('auth');
      set({ isLoggedIn: false, user: null });
    },
  };
});
