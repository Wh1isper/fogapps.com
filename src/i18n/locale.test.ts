import { describe, expect, test } from 'vitest';
import { resolveSwitcherSelectValue } from '../components/LanguageSwitcher';
import { TOOLS_ORIGIN } from './content';
import { loadMessages } from './loader';
import {
  SUPPORTED_LOCALES,
  buildCrossSiteUrl,
  detectBrowserLocale,
  interpolate,
  parseLocaleTag,
  parseSitePath,
  planLocaleLoad,
  resolveInitialNavigation,
} from './locale';

describe('16-locale parsing, URL priority, cross-site handoff, and switcher state', () => {
  test('parses BCP-47 tags with Chinese script-before-region precedence and legacy codes', () => {
    expect(parseLocaleTag('zh')).toBe('zh-cn');
    expect(parseLocaleTag('zh-CN')).toBe('zh-cn');
    expect(parseLocaleTag('zh-SG')).toBe('zh-cn');
    expect(parseLocaleTag('zh-Hans')).toBe('zh-cn');
    expect(parseLocaleTag('zh-Hans-TW')).toBe('zh-cn');
    expect(parseLocaleTag('zh-Hans-HK')).toBe('zh-cn');

    expect(parseLocaleTag('zh-TW')).toBe('zh-tw');
    expect(parseLocaleTag('zh-HK')).toBe('zh-tw');
    expect(parseLocaleTag('zh-MO')).toBe('zh-tw');
    expect(parseLocaleTag('zh-Hant')).toBe('zh-tw');
    expect(parseLocaleTag('zh-Hant-CN')).toBe('zh-tw');

    expect(parseLocaleTag('pt')).toBe('pt-br');
    expect(parseLocaleTag('pt-PT')).toBe('pt-br');
    expect(parseLocaleTag('pt-BR')).toBe('pt-br');
    expect(parseLocaleTag('in')).toBe('id');
    expect(parseLocaleTag('in-ID')).toBe('id');
    expect(parseLocaleTag('ar-SA')).toBe('ar');
    expect(parseLocaleTag('ja-JP')).toBe('ja');
    expect(parseLocaleTag('xx-ZZ')).toBeNull();
  });

  test('detectBrowserLocale picks the first supported entry in preference order', () => {
    expect(detectBrowserLocale(['sv-SE', 'pl-PL', 'ja-JP', 'zh-CN'])).toBe('ja');
    expect(detectBrowserLocale(['th-TH', 'zh-Hant-HK', 'en-US'])).toBe('zh-tw');
    expect(detectBrowserLocale(['sv-SE', 'fi-FI'])).toBe('en');
    expect(detectBrowserLocale([], 'de-AT')).toBe('de');
  });

  test('parseSitePath distinguishes unprefixed home, 15 localized prefixes, and real 404 paths', () => {
    expect(parseSitePath('/')).toEqual({ kind: 'home', pathLocale: null });
    expect(parseSitePath('/zh-cn')).toEqual({ kind: 'home', pathLocale: 'zh-cn' });
    expect(parseSitePath('/ar/')).toEqual({ kind: 'home', pathLocale: 'ar' });

    // `/en`, legacy `/zh`, and unknown nested paths are NOT valid home routes.
    expect(parseSitePath('/en')).toEqual({ kind: 'not-found', pathLocale: null });
    expect(parseSitePath('/zh')).toEqual({ kind: 'not-found', pathLocale: null });
    expect(parseSitePath('/ja/extra')).toEqual({ kind: 'not-found', pathLocale: 'ja' });
    expect(parseSitePath('/nonexistent')).toEqual({ kind: 'not-found', pathLocale: null });
  });

  test('explicit path prefix wins over conflicting ?lang= and cleans lang without altering preference', () => {
    const res = resolveInitialNavigation({
      pathname: '/de',
      search: '?lang=fr&ref=test',
      hash: '#top',
      storedRaw: 'zh-cn',
      languages: ['ko-KR'],
    });
    expect(res.kind).toBe('home');
    expect(res.displayLocale).toBe('de');
    expect(res.preference).toEqual({ mode: 'explicit', locale: 'zh-cn' });
    expect(res.persistPreference).toBeNull();
    expect(res.replaceUrl).toBe('/de?ref=test#top');

    // Prefixed 404 keeps pathLocale hint so 404 renders in that language without rewriting URL.
    const localized404 = resolveInitialNavigation({
      pathname: '/ja/missing',
      search: '',
      hash: '',
      storedRaw: 'en',
      languages: ['en-US'],
    });
    expect(localized404.kind).toBe('not-found');
    expect(localized404.displayLocale).toBe('ja');
    expect(localized404.replaceUrl).toBeNull();

    // Matching ?lang= on a prefixed path persists explicit preference and cleans only lang.
    const sameLang = resolveInitialNavigation({
      pathname: '/ja',
      search: '?lang=ja&ref=tools',
      hash: '#bio',
      storedRaw: 'zh-cn',
      languages: ['en-US'],
    });
    expect(sameLang.displayLocale).toBe('ja');
    expect(sameLang.persistPreference).toEqual({ mode: 'explicit', locale: 'ja' });
    expect(sameLang.replaceUrl).toBe('/ja?ref=tools#bio');
  });

  test('unprefixed / supports legacy ?lang=zh, explicit ?lang=en, and ?lang=auto while preserving search and hash', () => {
    const legacyZh = resolveInitialNavigation({
      pathname: '/',
      search: '?lang=zh&foo=1',
      hash: '#tools',
      storedRaw: null,
      languages: ['en-US'],
    });
    expect(legacyZh.displayLocale).toBe('zh-cn');
    expect(legacyZh.persistPreference).toEqual({ mode: 'explicit', locale: 'zh-cn' });
    expect(legacyZh.replaceUrl).toBe('/zh-cn?foo=1#tools');

    const explicitEn = resolveInitialNavigation({
      pathname: '/',
      search: '?lang=en&x=2',
      hash: '#top',
      storedRaw: 'zh-cn',
      languages: ['zh-CN'],
    });
    expect(explicitEn.displayLocale).toBe('en');
    expect(explicitEn.persistPreference).toEqual({ mode: 'explicit', locale: 'en' });
    expect(explicitEn.replaceUrl).toBe('/?x=2#top');

    const autoHandoff = resolveInitialNavigation({
      pathname: '/',
      search: '?lang=auto&k=v',
      hash: '#cap',
      storedRaw: 'ja',
      languages: ['en-US'],
    });
    expect(autoHandoff.displayLocale).toBe('en');
    expect(autoHandoff.preference).toEqual({ mode: 'auto' });
    expect(autoHandoff.persistPreference).toEqual({ mode: 'auto' });
    expect(autoHandoff.replaceUrl).toBe('/?k=v#cap');

    // Auto browser resolution on `/` never writes explicit preference into storage.
    const autoBrowser = resolveInitialNavigation({
      pathname: '/',
      search: '?utm=1',
      hash: '#top',
      storedRaw: null,
      languages: ['ko-KR'],
    });
    expect(autoBrowser.displayLocale).toBe('ko');
    expect(autoBrowser.persistPreference).toBeNull();
    expect(autoBrowser.replaceUrl).toBe('/ko?utm=1#top');
  });

  test('cross-site URLs use clean prefixes for non-en, explicit/auto handoff for en, and clean URLs for static HTML', () => {
    expect(
      buildCrossSiteUrl(TOOLS_ORIGIN, '/data', 'ja', { mode: 'explicit', locale: 'ja' }),
    ).toBe('https://tools.fogapps.com/ja/data');
    expect(buildCrossSiteUrl(TOOLS_ORIGIN, '/', 'zh-tw', { mode: 'auto' })).toBe(
      'https://tools.fogapps.com/zh-tw',
    );
    expect(
      buildCrossSiteUrl(TOOLS_ORIGIN, '/jwt', 'en', { mode: 'explicit', locale: 'en' }),
    ).toBe('https://tools.fogapps.com/jwt?lang=en');
    expect(buildCrossSiteUrl(TOOLS_ORIGIN, '/', 'en', { mode: 'auto' })).toBe(
      'https://tools.fogapps.com/?lang=auto',
    );
    expect(
      buildCrossSiteUrl(TOOLS_ORIGIN, '/data', 'en', { mode: 'explicit', locale: 'en' }, { staticHtml: true }),
    ).toBe('https://tools.fogapps.com/data');
  });

  test('switcher select value allows saving current language or clearing preference in all states', () => {
    // Auto mode matching browser -> `auto` checked, so clicking `en` triggers save explicit `en`.
    expect(resolveSwitcherSelectValue('en', { mode: 'auto' }, 'en')).toBe('auto');
    // Explicit mode matching display -> `en` checked, so clicking `auto` clears preference.
    expect(resolveSwitcherSelectValue('en', { mode: 'explicit', locale: 'en' }, 'en')).toBe('en');
    // Shared link `/ja` while stored pref is `zh-cn` -> neither checked, so clicking `ja` saves `ja`.
    expect(resolveSwitcherSelectValue('ja', { mode: 'explicit', locale: 'zh-cn' }, 'en')).toBe('');
    expect(resolveSwitcherSelectValue('ja', { mode: 'auto' }, 'en')).toBe('');
  });

  test('supports all 16 locales and dynamic loader resolves dictionaries cleanly and recovers from transient failures', async () => {
    expect(SUPPORTED_LOCALES).toHaveLength(16);
    expect(interpolate('Follow browser ({language})', { language: '日本語' })).toBe(
      'Follow browser (日本語)',
    );
    const ja = await loadMessages('ja');
    expect(ja.nav.toolsLink).toBe('ツール');
    const ar = await loadMessages('ar');
    expect(ar.nav.toolsLink).toBe('الأدوات');

    // Transient loader failure for an uncached locale should reject without poisoning cache,
    // allowing a subsequent retry to succeed.
    let failOnce = true;
    const trLoader = async () => {
      if (failOnce) {
        failOnce = false;
        throw new Error('network error');
      }
      return import('./messages/tr');
    };
    const fakeLoaders = { tr: trLoader } as Parameters<typeof loadMessages>[1];
    await expect(loadMessages('tr', fakeLoaders)).rejects.toThrow(/network error/);
    const tr = await loadMessages('tr', fakeLoaders);
    expect(tr.nav.toolsLink).toBe('Araçlar');
  });

  test('planLocaleLoad keeps passive retries non-persisting while manual selections persist and update URL', () => {
    // Passive initial/popstate failure retry (e.g. shared /de or auto-detected ja) must NOT write preference or URL.
    expect(planLocaleLoad({ kind: 'passive', locale: 'de' }, 'en')).toEqual({
      targetLocale: 'de',
      persistPreference: null,
      updateUrl: false,
    });
    expect(planLocaleLoad({ kind: 'passive', locale: 'ja' }, 'ja')).toEqual({
      targetLocale: 'ja',
      persistPreference: null,
      updateUrl: false,
    });

    // Manual language switcher choice/retry persists explicit or auto preference and updates URL.
    expect(planLocaleLoad({ kind: 'manual', choice: 'fr' }, 'en')).toEqual({
      targetLocale: 'fr',
      persistPreference: { mode: 'explicit', locale: 'fr' },
      updateUrl: true,
    });
    expect(planLocaleLoad({ kind: 'manual', choice: 'auto' }, 'ko')).toEqual({
      targetLocale: 'ko',
      persistPreference: { mode: 'auto' },
      updateUrl: true,
    });
  });
});
