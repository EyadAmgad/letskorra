import AsyncStorage from '@react-native-async-storage/async-storage';
import { I18nManager, Platform } from 'react-native';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { ar, en, StringKey } from './strings';

export type Language = 'en' | 'ar';
export type { StringKey };

function applyNativeDirection(language: Language) {
  if (Platform.OS === 'web') return;
  // Takes effect in real builds after a restart. Expo Go ignores it, so screens also set `direction`.
  I18nManager.allowRTL(language === 'ar');
  I18nManager.forceRTL(language === 'ar');
}

type LanguageState = { language: Language; setLanguage: (language: Language) => void };

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: 'en',
      setLanguage: (language) => {
        applyNativeDirection(language);
        set({ language });
      },
    }),
    { name: 'letskorra.language', storage: createJSONStorage(() => AsyncStorage) },
  ),
);

export function getDirection(): 'ltr' | 'rtl' {
  return useLanguageStore.getState().language === 'ar' ? 'rtl' : 'ltr';
}

// The root layout remounts the app when the language changes, so reading the store here is enough.
export function tr(key: StringKey, params: Record<string, string | number> = {}): string {
  const table = useLanguageStore.getState().language === 'ar' ? ar : en;
  return table[key].replace(/\{(\w+)\}/g, (_, name: string) => String(params[name] ?? ''));
}
