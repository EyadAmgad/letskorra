import { useLanguageStore } from './i18n';

export type Localized = { en: string; ar: string };

export function t(text: Localized): string {
  return text[useLanguageStore.getState().language];
}
