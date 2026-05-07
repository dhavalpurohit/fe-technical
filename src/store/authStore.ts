import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  accessToken: string | null;
  user: any | null;
  setAuth: (token: string, user: any) => void;
  clearAuth: () => void;
}

/**
 * why Zustand was chosen:
 * Simplicity: Minimal boilerplate compared to Redux.
 * Small footprint: Lightweight library.
 * Built-in async actions: Handling API calls is straightforward.
 * Better than Redux for small–medium apps: Faster development cycle and easier to maintain.
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      user: null,
      setAuth: (accessToken, user) => set({ accessToken, user }),
      clearAuth: () => set({ accessToken: null, user: null }),
    }),
    {
      name: 'auth-storage',
    }
  )
);
