import { SITE_ORIGIN } from '../i18n/content';
import { SUPPORTED_LOCALES, buildHomePath, type LocaleId } from '../i18n/locale';

export const SITEMAP_URL = `${SITE_ORIGIN}/sitemap.xml`;

export interface AlternateLink {
  hreflang: string;
  href: string;
}

export function buildCanonicalUrl(locale: LocaleId): string {
  const path = buildHomePath(locale);
  return path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
}

export function getPublicPaths(): readonly string[] {
  return SUPPORTED_LOCALES.map((entry) => buildHomePath(entry.id));
}

export function getPublicUrls(): readonly string[] {
  return SUPPORTED_LOCALES.map((entry) => buildCanonicalUrl(entry.id));
}

/**
 * Complete reciprocal hreflang set: all 16 supported locales
 * (`zh-Hans`, `zh-Hant`, `pt-BR`, etc.) plus `x-default` pointing to the English root.
 */
export function getAlternateLinks(): readonly AlternateLink[] {
  return [
    ...SUPPORTED_LOCALES.map((entry) => ({
      hreflang: entry.hreflang,
      href: buildCanonicalUrl(entry.id),
    })),
    {
      hreflang: 'x-default',
      href: buildCanonicalUrl('en'),
    },
  ];
}
