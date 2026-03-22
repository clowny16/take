'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Role } from '@/types';
import { MOCK_USERS } from '@/lib/mockData';

interface AuthState {
  currentUser: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      currentUser: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      login: (email, password) => {
        const user = MOCK_USERS.find(u => u.email === email && u.password === password);
        if (user) {
          set({ currentUser: user, isAuthenticated: true, error: null });
          return true;
        }
        set({ error: 'Invalid email or password. Please try again.' });
        return false;
      },
      logout: () => set({ currentUser: null, isAuthenticated: false, error: null }),
      updateProfile: (data) => {
        const current = get().currentUser;
        if (current) set({ currentUser: { ...current, ...data } });
      },
      clearError: () => set({ error: null }),
    }),
    { name: 'hosapp-auth' }
  )
);
