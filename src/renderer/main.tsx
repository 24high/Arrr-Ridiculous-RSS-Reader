// Copyright 2026 Dennis Michael Heine. All rights reserved.
// Proprietary software. See LICENSE.md for the End User License Agreement.

import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { I18nProvider } from './i18n';
import { initI18n } from './i18n/init';

initI18n();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <I18nProvider>
    <App />
  </I18nProvider>
);
