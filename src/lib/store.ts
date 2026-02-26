import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  level: number;
  points: number;
  streak: number;
  joinedAt: string;
}

export interface AppState {
  user: User | null;
  theme: 'light' | 'dark' | 'system';
  notifications: Notification[];
  isLoading: boolean;
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

interface AppActions extends AppState {
  setUser: (user: User | null) => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void;
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
  setLoading: (loading: boolean) => void;
}

export const useAppStore = create<AppState & AppActions>()(
  persist(
    (set, get) => ({
      user: null,
      theme: 'system',
      notifications: [],
      isLoading: false,

      setUser: (user) => set({ user }),
      setTheme: (theme) => set({ theme }),
      addNotification: (notification) => set(
        (state) => ({
          notifications: [
            {
              ...notification,
              id: crypto.randomUUID(),
              createdAt: new Date().toISOString(),
              read: false,
            },
            ...state.notifications,
          ],
        })
      ),
      markNotificationRead: (id) =>
        set(
          (state) => ({
            notifications: state.notifications.map((n) =>
              n.id === id ? { ...n, read: true } : n
            ),
          })
        ),
      clearNotifications: () => set({ notifications: [] }),
      setLoading: (loading) => set({ isLoading: loading }),
    }),
    {
      name: 'yoga-bliss-store',
      partialize: (state) => ({
        user: state.user,
        theme: state.theme,
      }),
    }
  )
);
