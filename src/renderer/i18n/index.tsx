// Copyright 2026 Dennis Michael Heine. All rights reserved.
// Proprietary software. See LICENSE.md for the End User License Agreement.

import React, { createContext, useContext, useState, useCallback } from 'react';

export type UiLanguage = 'en' | 'de' | 'es' | 'fr' | 'it' | 'hi' | 'ru' | 'zh' | 'ja';

export const UI_LANGUAGES: Array<{ code: UiLanguage; name: string }> = [
  { code: 'en', name: 'English' },
  { code: 'de', name: 'Deutsch' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'it', name: 'Italiano' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'ru', name: 'Русский' },
  { code: 'zh', name: '中文' },
  { code: 'ja', name: '日本語' },
];

const translations: Record<UiLanguage, Record<string, string>> = {} as any;

export function registerLocale(lang: UiLanguage, data: Record<string, string>) {
  translations[lang] = data;
}

export function t(key: string, lang?: UiLanguage): string {
  const currentLang = lang || i18nContext.currentLang || 'en';
  const locale = translations[currentLang];
  if (locale && locale[key]) {
    return locale[key];
  }
  // Fallback to English
  const enLocale = translations['en'];
  if (enLocale && enLocale[key]) {
    return enLocale[key];
  }
  return key;
}

// Simple module-level state for non-React usage
export const i18nContext = {
  currentLang: 'en' as UiLanguage,
  setLang: (lang: UiLanguage) => {
    i18nContext.currentLang = lang;
  },
};

interface I18nContextType {
  lang: UiLanguage;
  setLang: (lang: UiLanguage) => void;
  t: (key: string) => string;
}

const Context = createContext<I18nContextType>({
  lang: 'en',
  setLang: () => {},
  t: (key: string) => key,
});

export const I18nProvider: React.FC<{ children: React.ReactNode; initialLang?: UiLanguage }> = ({
  children,
  initialLang = 'en',
}) => {
  const [lang, setLangState] = useState<UiLanguage>(initialLang);

  const setLang = useCallback((newLang: UiLanguage) => {
    setLangState(newLang);
    i18nContext.currentLang = newLang;
  }, []);

  const translate = useCallback((key: string) => t(key, lang), [lang]);

  return <Context.Provider value={{ lang, setLang, t: translate }}>{children}</Context.Provider>;
};

export function useI18n() {
  return useContext(Context);
}
