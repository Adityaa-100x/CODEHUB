import { create } from 'zustand';

const getInitialTheme = () => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('codehub_theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
};

const getInitialUser = () => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('codehub_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
  }
  return null;
};

const getInitialToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('codehub_token') || null;
  }
  return null;
};

export const useAppStore = create((set, get) => ({
  theme: getInitialTheme(),
  isDemoOpen: false,
  activeTrack: 'All',
  searchQuery: '',
  user: getInitialUser(),
  token: getInitialToken(),
  showOnboardingModal: false,
  pendingUser: null,

  setTheme: (theme) => {
    localStorage.setItem('codehub_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    set({ theme });
  },

  toggleTheme: () => {
    const nextTheme = get().theme === 'dark' ? 'light' : 'dark';
    get().setTheme(nextTheme);
  },

  setAuth: (user, token) => {
    if (user && token) {
      localStorage.setItem('codehub_user', JSON.stringify(user));
      localStorage.setItem('codehub_token', token);
    } else {
      localStorage.removeItem('codehub_user');
      localStorage.removeItem('codehub_token');
    }
    set({ user, token, showOnboardingModal: false, pendingUser: null });
  },

  setPendingOnboarding: (user, token) => {
    set({ pendingUser: user, token, showOnboardingModal: true });
  },

  cancelOnboarding: () => {
    localStorage.removeItem('codehub_user');
    localStorage.removeItem('codehub_token');
    set({ user: null, token: null, showOnboardingModal: false, pendingUser: null });
  },

  finishOnboarding: (updatedUser) => {
    const userToSave = { ...get().pendingUser, ...updatedUser, profileCompleted: true };
    localStorage.setItem('codehub_user', JSON.stringify(userToSave));
    set({ user: userToSave, showOnboardingModal: false, pendingUser: null });
  },

  logout: () => {
    localStorage.removeItem('codehub_user');
    localStorage.removeItem('codehub_token');
    set({ user: null, token: null, showOnboardingModal: false, pendingUser: null });
  },

  setDemoOpen: (isOpen) => set({ isDemoOpen: isOpen }),
  setActiveTrack: (track) => set({ activeTrack: track }),
  setSearchQuery: (query) => set({ searchQuery: query }),
}));
