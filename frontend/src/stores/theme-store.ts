import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ThemeType = 'mocha' | 'ocean' | 'forest' | 'sunset';

interface ThemeStore {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: 'mocha',
      setTheme: (theme: ThemeType) => set({ theme }),
    }),
    { name: 'theme-store' },
  ),
);

// Theme color palettes
export const themeColors = {
  mocha: {
    primary500: '#5C3D2E',
    primary50: '#F0EBE6',
    accent: '#7D5A3B',
    name: 'Mocha Brown',
  },
  ocean: {
    primary500: '#1e3a5f',
    primary50: '#e0eef7',
    accent: '#2563eb',
    name: 'Ocean Blue',
  },
  forest: {
    primary500: '#2d5016',
    primary50: '#e8f1de',
    accent: '#16a34a',
    name: 'Forest Green',
  },
  sunset: {
    primary500: '#7c2d12',
    primary50: '#fef3c7',
    accent: '#ea580c',
    name: 'Sunset Orange',
  },
};
