import AsyncStorage from '@react-native-async-storage/async-storage';
import { useColorScheme } from 'react-native';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type ThemePreference = { mode: 'system' | 'light' | 'dark'; setDark: (dark: boolean) => void };

export const useThemeStore = create<ThemePreference>()(
  persist(
    (set) => ({ mode: 'system', setDark: (dark) => set({ mode: dark ? 'dark' : 'light' }) }),
    { name: 'letskorra.theme', storage: createJSONStorage(() => AsyncStorage) },
  ),
);

export function useIsDark(): boolean {
  const system = useColorScheme();
  const mode = useThemeStore((s) => s.mode);
  return mode === 'system' ? system === 'dark' : mode === 'dark';
}
