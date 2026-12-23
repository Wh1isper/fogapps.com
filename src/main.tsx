import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { getDefaultMessages, loadMessages } from './i18n/loader';
import {
  LOCALE_STORAGE_KEY,
  getLocaleMeta,
  resolveInitialNavigation,
  saveLocalePreference,
} from './i18n/locale';
import './index.css';

async function bootstrap() {
  let storedRaw: string | null = null;
  try {
    storedRaw = window.localStorage.getItem(LOCALE_STORAGE_KEY);
  } catch {
    storedRaw = null;
  }

  const initialNav = resolveInitialNavigation({
    pathname: window.location.pathname,
    search: window.location.search,
    hash: window.location.hash,
    storedRaw,
    languages: navigator.languages,
    language: navigator.language,
  });

  if (initialNav.persistPreference) {
    saveLocalePreference(initialNav.persistPreference);
  }

  if (initialNav.replaceUrl) {
    try {
      window.history.replaceState(null, '', initialNav.replaceUrl);
    } catch {
      // Ignore history restrictions in sandboxed frames
    }
  }

  const initialMeta = getLocaleMeta(initialNav.displayLocale);
  document.documentElement.lang = initialMeta.htmlLang;
  document.documentElement.dir = initialMeta.dir;

  let initialMessages = getDefaultMessages();
  let initialLoadFailed = false;
  try {
    initialMessages = await loadMessages(initialNav.displayLocale);
  } catch {
    initialLoadFailed = initialNav.displayLocale !== 'en';
  }

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App
        initialKind={initialNav.kind}
        initialLocale={initialLoadFailed ? 'en' : initialNav.displayLocale}
        initialPreference={initialNav.preference}
        initialMessages={initialMessages}
        initialFailedLocale={initialLoadFailed ? initialNav.displayLocale : null}
      />
    </StrictMode>,
  );
}

void bootstrap();
