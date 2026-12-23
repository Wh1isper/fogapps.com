import type { LocaleId, NonEnglishLocaleId } from './locale';
import en, { type Messages } from './messages/en';

type MessageLoader = () => Promise<{ default: Messages }>;

const MESSAGE_LOADERS: Record<NonEnglishLocaleId, MessageLoader> = {
  'zh-cn': () => import('./messages/zh-cn'),
  'zh-tw': () => import('./messages/zh-tw'),
  ja: () => import('./messages/ja'),
  ko: () => import('./messages/ko'),
  es: () => import('./messages/es'),
  fr: () => import('./messages/fr'),
  de: () => import('./messages/de'),
  'pt-br': () => import('./messages/pt-br'),
  ru: () => import('./messages/ru'),
  it: () => import('./messages/it'),
  hi: () => import('./messages/hi'),
  id: () => import('./messages/id'),
  vi: () => import('./messages/vi'),
  tr: () => import('./messages/tr'),
  ar: () => import('./messages/ar'),
};

const cache = new Map<LocaleId, Messages>([['en', en]]);
const inFlight = new Map<LocaleId, Promise<Messages>>();

export function getCachedMessages(locale: LocaleId): Messages | undefined {
  return cache.get(locale);
}

export function getDefaultMessages(): Messages {
  return en;
}

export async function loadMessages(
  locale: LocaleId,
  loaders: Record<NonEnglishLocaleId, MessageLoader> = MESSAGE_LOADERS,
): Promise<Messages> {
  const cached = cache.get(locale);
  if (cached) {
    return cached;
  }

  if (locale === 'en') {
    return en;
  }

  const pending = inFlight.get(locale);
  if (pending) {
    return pending;
  }

  const promise = loaders[locale]()
    .then((mod) => {
      cache.set(locale, mod.default);
      return mod.default;
    })
    .finally(() => {
      inFlight.delete(locale);
    });

  inFlight.set(locale, promise);
  return promise;
}
