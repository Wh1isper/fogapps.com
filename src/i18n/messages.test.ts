import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, test } from 'vitest';
import { ALL_MESSAGES } from './all-messages';
import { SUPPORTED_LOCALES, type LocaleId } from './locale';

function flattenStrings(obj: unknown, prefix = ''): Array<[string, string]> {
  const out: Array<[string, string]> = [];
  if (typeof obj === 'string') {
    out.push([prefix, obj]);
    return out;
  }
  if (obj && typeof obj === 'object') {
    for (const [key, val] of Object.entries(obj)) {
      const next = prefix ? `${prefix}.${key}` : key;
      out.push(...flattenStrings(val, next));
    }
  }
  return out;
}

function extractPlaceholders(text: string): string[] {
  return Array.from(text.matchAll(/\{([a-zA-Z0-9_]+)\}/g), (m) => m[1]).sort();
}

// Keys where identical terms across Latin-script or technical locales are genuinely accurate.
const EXACT_COGNATE_ALLOWLIST = new Set<string>([
  'hero.githubButton',
  'toolsSpotlight.featured.jwt',
  'nav.cityLabel',
  'footer.note',
]);

// Narrow per-locale cognates for legitimate loanwords (never full sentences).
const LOCALE_COGNATE_ALLOWLIST: Partial<Record<LocaleId, readonly string[]>> = {
  de: [
    'nav.toolsLink',
    'toolsSpotlight.featured.tokenizer',
    'capabilities.items.web.title',
    'footer.blogLink',
  ],
  es: ['footer.blogLink'],
  fr: ['footer.blogLink'],
  'pt-br': ['footer.blogLink'],
  it: ['footer.blogLink'],
  id: ['toolsSpotlight.featured.data', 'toolsSpotlight.featured.tokenizer', 'footer.blogLink'],
  vi: ['footer.blogLink'],
  tr: ['footer.blogLink'],
};

const SCRIPT_PATTERNS: Partial<Record<LocaleId, RegExp>> = {
  'zh-cn': /[\u4e00-\u9fff]/,
  'zh-tw': /[\u4e00-\u9fff]/,
  ja: /[\u3040-\u30ff]/,
  ko: /[\uac00-\ud7af]/,
  ru: /[\u0400-\u04ff]/,
  hi: /[\u0900-\u097f]/,
  ar: /[\u0600-\u06ff]/,
};

describe('16-locale dictionary completeness, placeholders, and real translation quality', () => {
  const enEntries = flattenStrings(ALL_MESSAGES.en);
  const enMap = new Map(enEntries);

  test('every locale has identical keys, non-empty strings, and exact {param} placeholders', () => {
    for (const meta of SUPPORTED_LOCALES) {
      const entries = flattenStrings(ALL_MESSAGES[meta.id]);
      expect(entries.map(([k]) => k), `${meta.id} keys`).toEqual(enEntries.map(([k]) => k));

      for (const [key, value] of entries) {
        expect(value.trim().length, `${meta.id}.${key} must be non-empty`).toBeGreaterThan(0);
        expect(
          extractPlaceholders(value),
          `${meta.id}.${key} placeholders must match en`,
        ).toEqual(extractPlaceholders(enMap.get(key)!));
      }
    }
  });

  test('non-English locales provide real native translations rather than copied English', () => {
    for (const meta of SUPPORTED_LOCALES) {
      if (meta.id === 'en') continue;
      const entries = flattenStrings(ALL_MESSAGES[meta.id]);
      const localeCognates = new Set(LOCALE_COGNATE_ALLOWLIST[meta.id] ?? []);

      for (const [key, value] of entries) {
        const enValue = enMap.get(key)!;
        if (EXACT_COGNATE_ALLOWLIST.has(key) || localeCognates.has(key)) {
          continue;
        }
        expect(
          value,
          `${meta.id}.${key} must not copy English verbatim`,
        ).not.toBe(enValue);
      }

      const scriptRe = SCRIPT_PATTERNS[meta.id];
      if (scriptRe) {
        const combined = entries.map(([, v]) => v).join(' ');
        expect(combined, `${meta.id} must use its native script`).toMatch(scriptRe);
      }
    }

    // Simplified and Traditional Chinese must remain distinct in script-divergent strings.
    expect(ALL_MESSAGES['zh-cn'].seo.title).not.toBe(ALL_MESSAGES['zh-tw'].seo.title);
    expect(ALL_MESSAGES['zh-cn'].hero.bio).not.toBe(ALL_MESSAGES['zh-tw'].hero.bio);
    expect(ALL_MESSAGES['zh-cn'].toolsSpotlight.title).not.toBe(
      ALL_MESSAGES['zh-tw'].toolsSpotlight.title,
    );
  });

  test('client UI no longer uses StableText binary overlap or legacy hardcoded zh checks', () => {
    const appSource = fs.readFileSync(path.resolve(process.cwd(), 'src/App.tsx'), 'utf8');
    expect(appSource).not.toContain('StableText');
    expect(appSource).not.toContain("locale === 'zh'");
  });
});
