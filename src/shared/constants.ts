// Copyright 2026 Dennis Michael Heine. All rights reserved.
// Proprietary software. See LICENSE.md for the End User License Agreement.

export const SUPPORTED_LANGUAGES: Array<{ code: string; name: string }> = [
  { code: 'de', name: 'Deutsch' },
  { code: 'fr', name: 'Französisch' },
  { code: 'es', name: 'Spanisch' },
  { code: 'en', name: 'Englisch' },
  { code: 'it', name: 'Italienisch' },
  { code: 'hi', name: 'Hindi' },
  { code: 'zh', name: 'Chinesisch' },
  { code: 'ru', name: 'Russisch' },
  { code: 'ja', name: 'Japanisch' },
];

export type SupportedLanguage = 'de' | 'fr' | 'es' | 'en' | 'it' | 'hi' | 'zh' | 'ru' | 'ja';
