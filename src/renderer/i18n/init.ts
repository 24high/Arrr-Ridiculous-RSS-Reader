// Copyright 2026 Dennis Michael Heine. All rights reserved.
// Proprietary software. See LICENSE.md for the End User License Agreement.

import { registerLocale } from '.';
import type { UiLanguage } from '.';

import en from './locales/en';
import de from './locales/de';
import es from './locales/es';
import fr from './locales/fr';
import it from './locales/it';
import hi from './locales/hi';
import ru from './locales/ru';
import zh from './locales/zh';
import ja from './locales/ja';

const locales: Record<UiLanguage, Record<string, string>> = {
  en,
  de,
  es,
  fr,
  it,
  hi,
  ru,
  zh,
  ja,
};

export function initI18n() {
  (Object.keys(locales) as UiLanguage[]).forEach((lang) => {
    registerLocale(lang, locales[lang]);
  });
}
