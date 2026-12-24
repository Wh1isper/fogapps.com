import { ALL_MESSAGES } from '../i18n/all-messages';
import {
  BLOG_URL,
  CAMUS_QUOTE,
  CAPABILITY_ITEMS,
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  DOMAIN_DISPLAY,
  FEATURED_TOOLS,
  GITHUB_URL,
  LINKEDIN_URL,
  TOOLS_DOMAIN_DISPLAY,
  TOOLS_ORIGIN,
  X_URL,
} from '../i18n/content';
import {
  SUPPORTED_LOCALES,
  buildCrossSiteUrl,
  buildHomePath,
  getLocaleMeta,
  type LocaleId,
} from '../i18n/locale';
import {
  SITEMAP_URL,
  buildCanonicalUrl,
  getAlternateLinks,
  getPublicPaths,
  getPublicUrls,
  type AlternateLink,
} from './urls';

export { SITEMAP_URL, buildCanonicalUrl, getAlternateLinks, getPublicPaths, getPublicUrls };
export type { AlternateLink };

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function generateSitemapXml(): string {
  const entries = getPublicUrls()
    .map((url) => `  <url>\n    <loc>${escapeXml(url)}</loc>\n  </url>`)
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    entries,
    '</urlset>',
    '',
  ].join('\n');
}

export function generateRobotsTxt(): string {
  return [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${SITEMAP_URL}`,
    '',
  ].join('\n');
}

/**
 * Renders genuine localized pre-JS HTML inside #root using the exact same
 * dictionary as React, with clean canonical internal and cross-site links.
 */
export function renderStaticFallbackHtml(locale: LocaleId): string {
  const msg = ALL_MESSAGES[locale];
  const staticPref = { mode: 'auto' as const };
  const allToolsHref = buildCrossSiteUrl(TOOLS_ORIGIN, '/', locale, staticPref, {
    staticHtml: true,
  });

  const featuredHtml = FEATURED_TOOLS.map((tool) => {
    const href = buildCrossSiteUrl(TOOLS_ORIGIN, tool.path, locale, staticPref, {
      staticHtml: true,
    });
    const label = msg.toolsSpotlight.featured[tool.key];
    return `<a href="${escapeHtml(href)}" class="inline-flex h-7 items-center gap-1.5 border-2 border-ink bg-mist-panel px-2.5 font-mono text-[11.5px] font-bold text-ink no-underline"><span lang="en" dir="ltr" class="text-ink-subtle">${escapeHtml(tool.path)}</span><span class="font-sans font-extrabold text-ink">${escapeHtml(label)}</span></a>`;
  }).join('');

  const accentBg: Record<'ai' | 'web' | 'systems', string> = {
    ai: 'bg-mint',
    web: 'bg-sky',
    systems: 'bg-tangerine',
  };

  const capabilitiesHtml = CAPABILITY_ITEMS.map((item) => {
    const content = msg.capabilities.items[item.id];
    return `<article class="neo-bento-card flex flex-col bg-white"><div class="flex h-9 shrink-0 items-center justify-between border-b-2 border-ink px-4 ${accentBg[item.id]}"><span dir="ltr" class="font-mono text-xs font-extrabold text-ink">${escapeHtml(item.index)}</span></div><div class="flex-1 p-5"><h2 class="text-[15.5px] leading-6 font-extrabold text-ink">${escapeHtml(content.title)}</h2><p class="mt-2 text-[13.5px] leading-[1.65] text-ink-muted">${escapeHtml(content.body)}</p></div></article>`;
  }).join('');

  const localeLinksHtml = SUPPORTED_LOCALES.map((entry) => {
    const href = buildHomePath(entry.id);
    return `<a href="${escapeHtml(href)}" lang="${escapeHtml(entry.htmlLang)}" dir="${entry.dir}" class="text-ink-muted underline-offset-4 hover:text-ink hover:underline">${escapeHtml(entry.nativeName)}</a>`;
  }).join(' ');

  return `<div class="dot-grid-canvas flex min-h-screen flex-col overflow-x-clip text-ink">
  <header class="w-full pt-5 sm:pt-7">
    <div class="mx-auto flex max-w-[960px] items-center justify-between gap-2 px-5 sm:gap-3 sm:px-8">
      <a href="${escapeHtml(buildHomePath(locale))}" lang="en" dir="ltr" class="inline-flex min-w-0 items-center gap-2 text-ink no-underline">
        <span class="text-base font-black text-ink">Wh1isper</span>
        <span class="hidden border-2 border-ink bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-ink sm:inline-block">${escapeHtml(DOMAIN_DISPLAY)}</span>
      </a>
      <a href="${escapeHtml(allToolsHref)}" class="inline-flex h-[30px] items-center border-2 border-ink bg-mint px-2.5 text-xs font-extrabold text-ink no-underline">${escapeHtml(msg.nav.toolsLink)}</a>
    </div>
  </header>
  <main id="main-content" class="mx-auto flex w-full max-w-[960px] flex-1 flex-col justify-center gap-5 px-5 py-7 sm:px-8 sm:py-9">
    <section class="neo-hero-card bg-white p-6 sm:p-8 lg:p-9">
      <h1 class="text-[1.5rem] leading-[1.24] font-black text-ink sm:text-[2.0625rem]">
        <span class="block">${escapeHtml(msg.hero.headlineLine1)}</span>
        <span class="mt-0.5 block text-ink-muted">${escapeHtml(msg.hero.headlineLine2)}</span>
      </h1>
      <p class="mt-4 max-w-[34rem] text-[15px] leading-[1.72] text-ink-muted">${escapeHtml(msg.hero.bio)}</p>
      <div class="mt-6 flex flex-wrap items-center gap-3">
        <a href="${escapeHtml(CONTACT_EMAIL_HREF)}" lang="en" dir="ltr" class="neo-btn inline-flex h-[44px] items-center bg-mint px-4 font-mono text-[13px] font-bold text-ink no-underline">${escapeHtml(CONTACT_EMAIL)}</a>
        <a href="${escapeHtml(GITHUB_URL)}" lang="en" dir="ltr" class="neo-btn inline-flex h-[44px] items-center bg-white px-4 text-sm font-bold text-ink no-underline">${escapeHtml(msg.hero.githubButton)}</a>
      </div>
      <p lang="fr" dir="ltr" class="mt-5 font-serif text-[12.5px] italic font-bold text-ink">&ldquo;${escapeHtml(CAMUS_QUOTE)}&rdquo;</p>
    </section>
    <section aria-label="${escapeHtml(msg.toolsSpotlight.regionLabel)}" class="neo-bento-card bg-white p-5 sm:px-6">
      <div class="flex flex-wrap items-center gap-2">
        <h2 class="text-base font-black text-ink">${escapeHtml(msg.toolsSpotlight.title)}</h2>
        <span lang="en" dir="ltr" class="border-2 border-ink bg-mist-panel px-1.5 py-0.5 font-mono text-[11px] font-bold text-ink">${escapeHtml(TOOLS_DOMAIN_DISPLAY)}</span>
      </div>
      <p class="mt-1.5 text-[13.5px] leading-[1.6] text-ink-muted">${escapeHtml(msg.toolsSpotlight.summary)}</p>
      <div class="mt-3 flex flex-wrap items-center gap-2">${featuredHtml}<a href="${escapeHtml(allToolsHref)}" class="neo-btn inline-flex h-9 items-center bg-mint px-3.5 text-xs font-extrabold text-ink no-underline">${escapeHtml(msg.toolsSpotlight.allToolsButton)}</a></div>
    </section>
    <section aria-label="${escapeHtml(msg.capabilities.regionLabel)}" class="grid grid-cols-1 gap-5 md:grid-cols-3">${capabilitiesHtml}</section>
  </main>
  <footer class="w-full pt-2 pb-5 sm:pb-6">
    <div class="mx-auto flex max-w-[960px] flex-col gap-3 px-5 font-mono text-xs text-ink-subtle sm:px-8">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div><span lang="en" dir="ltr" class="font-bold text-ink">Wh1isper · ${escapeHtml(DOMAIN_DISPLAY)}</span> / ${escapeHtml(msg.footer.note)}</div>
        <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1 sm:gap-x-4"><a href="${escapeHtml(CONTACT_EMAIL_HREF)}" lang="en" dir="ltr" class="text-ink-muted underline-offset-4 hover:text-ink hover:underline">${escapeHtml(CONTACT_EMAIL)}</a><a href="${escapeHtml(BLOG_URL)}" hreflang="zh-Hans" target="_blank" rel="noopener noreferrer" class="text-ink-muted underline-offset-4 hover:text-ink hover:underline">${escapeHtml(msg.footer.blogLink)}</a><a href="${escapeHtml(GITHUB_URL)}" lang="en" dir="ltr" target="_blank" rel="noopener noreferrer" class="text-ink-muted underline-offset-4 hover:text-ink hover:underline">GitHub</a><span class="inline-flex items-center gap-x-2.5 sm:gap-x-4"><a href="${escapeHtml(LINKEDIN_URL)}" lang="en" dir="ltr" target="_blank" rel="noopener noreferrer" class="text-ink-muted underline-offset-4 hover:text-ink hover:underline">LinkedIn</a><a href="${escapeHtml(X_URL)}" aria-label="X (@wh1isper_)" lang="en" dir="ltr" target="_blank" rel="noopener noreferrer" class="-mx-1.5 -my-1 inline-flex items-center px-1.5 py-1 text-ink-muted underline-offset-4 hover:text-ink hover:underline">X</a></span></div>
      </div>
      <nav aria-label="${escapeHtml(msg.nav.languageLabel)}" class="flex flex-wrap gap-x-3 gap-y-1 font-sans text-[11px]">${localeLinksHtml}</nav>
    </div>
  </footer>
</div>`;
}

export function renderRouteHtml(
  templateHtml: string,
  locale: LocaleId,
  options?: { preloadChunk?: string },
): string {
  const meta = getLocaleMeta(locale);
  const msg = ALL_MESSAGES[locale];
  const canonicalUrl = buildCanonicalUrl(locale);
  const alternatesHtml = getAlternateLinks()
    .map(
      (alt) =>
        `    <link rel="alternate" hreflang="${escapeHtml(alt.hreflang)}" href="${escapeHtml(alt.href)}" />`,
    )
    .join('\n');

  let html = templateHtml;

  html = html.replace(
    /<html\b[^>]*>/,
    `<html lang="${escapeHtml(meta.htmlLang)}" dir="${meta.dir}">`,
  );

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(msg.seo.title)}</title>`);

  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeHtml(msg.seo.description)}" />`,
  );

  html = html.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />\n${alternatesHtml}`,
  );

  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
  );

  html = html.replace(
    /<meta\s+property="og:locale"[\s\S]*?\/>/,
    `<meta property="og:locale" content="${escapeHtml(meta.ogLocale)}" />`,
  );

  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${escapeHtml(msg.seo.ogTitle)}" />`,
  );

  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeHtml(msg.seo.ogDescription)}" />`,
  );

  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${escapeHtml(msg.seo.ogTitle)}" />`,
  );

  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeHtml(msg.seo.twitterDescription)}" />`,
  );

  if (options?.preloadChunk) {
    html = html.replace(
      '</head>',
      `    <link rel="modulepreload" crossorigin href="${escapeHtml(options.preloadChunk)}" />\n  </head>`,
    );
  }

  const fallbackMarkup = renderStaticFallbackHtml(locale);
  html = html.replace('<div id="root"></div>', `<div id="root">${fallbackMarkup}</div>`);

  return html;
}

/**
 * Generates dist/404.html from the built Vite app shell with static noindex,
 * no canonical/hreflang, pixel-styled fallback markup, and full JS hydration so
 * unknown paths (including `/<locale>/missing`) localize on mount without ever
 * rendering as the homepage.
 */
export function renderNotFoundHtml(templateHtml: string): string {
  const msg = ALL_MESSAGES.en;
  let html = templateHtml;

  html = html.replace(/<html\b[^>]*>/, '<html lang="en" dir="ltr">');
  html = html.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>404 — ${escapeHtml(msg.notFound.title)} | Wh1isper · ${escapeHtml(DOMAIN_DISPLAY)}</title>`,
  );
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeHtml(msg.notFound.description)}" />`,
  );
  html = html.replace(/\s*<link\s+rel="canonical"[\s\S]*?\/>/, '');
  html = html.replace(/\s*<meta\s+property="og:url"[\s\S]*?\/>/, '');
  html = html.replace(
    /<meta\s+name="author"[\s\S]*?\/>/,
    (match) => `${match}\n    <meta name="robots" content="noindex" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="404 — ${escapeHtml(msg.notFound.title)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeHtml(msg.notFound.description)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="404 — ${escapeHtml(msg.notFound.title)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeHtml(msg.notFound.description)}" />`,
  );

  const fallback = `<div class="dot-grid-canvas flex min-h-screen flex-col items-center justify-center p-6 text-ink">
  <section class="neo-hero-card w-full max-w-md bg-white">
    <div dir="ltr" class="flex items-center justify-between border-b-2 border-ink bg-mint px-4 py-2 font-mono text-xs font-bold text-ink">
      <span>404</span>
      <span>${escapeHtml(DOMAIN_DISPLAY)}</span>
    </div>
    <div class="p-6 sm:p-7">
      <h1 class="text-2xl font-black tracking-[-0.03em] text-ink">${escapeHtml(msg.notFound.title)}</h1>
      <p class="mt-2.5 text-sm leading-relaxed text-ink-muted">${escapeHtml(msg.notFound.description)}</p>
      <div class="mt-6">
        <a href="/" class="neo-btn inline-flex h-[42px] items-center bg-mint px-4 text-sm font-extrabold text-ink no-underline">${escapeHtml(msg.notFound.backButton)}</a>
      </div>
    </div>
  </section>
</div>`;

  html = html.replace('<div id="root"></div>', `<div id="root">${fallback}</div>`);
  return html;
}
