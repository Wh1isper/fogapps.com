import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');

const LOCALES = [
  { id: 'en', htmlLang: 'en', hreflang: 'en', dir: 'ltr' },
  { id: 'zh-cn', htmlLang: 'zh-Hans', hreflang: 'zh-Hans', dir: 'ltr' },
  { id: 'zh-tw', htmlLang: 'zh-Hant', hreflang: 'zh-Hant', dir: 'ltr' },
  { id: 'ja', htmlLang: 'ja', hreflang: 'ja', dir: 'ltr' },
  { id: 'ko', htmlLang: 'ko', hreflang: 'ko', dir: 'ltr' },
  { id: 'es', htmlLang: 'es', hreflang: 'es', dir: 'ltr' },
  { id: 'fr', htmlLang: 'fr', hreflang: 'fr', dir: 'ltr' },
  { id: 'de', htmlLang: 'de', hreflang: 'de', dir: 'ltr' },
  { id: 'pt-br', htmlLang: 'pt-BR', hreflang: 'pt-BR', dir: 'ltr' },
  { id: 'ru', htmlLang: 'ru', hreflang: 'ru', dir: 'ltr' },
  { id: 'it', htmlLang: 'it', hreflang: 'it', dir: 'ltr' },
  { id: 'hi', htmlLang: 'hi', hreflang: 'hi', dir: 'ltr' },
  { id: 'id', htmlLang: 'id', hreflang: 'id', dir: 'ltr' },
  { id: 'vi', htmlLang: 'vi', hreflang: 'vi', dir: 'ltr' },
  { id: 'tr', htmlLang: 'tr', hreflang: 'tr', dir: 'ltr' },
  { id: 'ar', htmlLang: 'ar', hreflang: 'ar', dir: 'rtl' },
];

function readDist(relativePath) {
  const fullPath = path.join(distDir, relativePath);
  assert.ok(fs.existsSync(fullPath), `Expected dist/${relativePath} to exist`);
  return fs.readFileSync(fullPath, 'utf8');
}

// 1. Validate sitemap.xml
const sitemap = readDist('sitemap.xml');
assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
assert.ok(sitemap.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'));
assert.ok(!sitemap.includes('<priority>'));
assert.ok(!sitemap.includes('<changefreq>'));
assert.ok(!sitemap.includes('<lastmod>'));

const sitemapUrls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => url);
const expectedUrls = LOCALES.map((l) =>
  l.id === 'en' ? 'https://fogapps.com/' : `https://fogapps.com/${l.id}`,
);
assert.deepEqual(sitemapUrls, expectedUrls, 'sitemap.xml must list all 16 clean canonical URLs');

// 2. Validate robots.txt
const robots = readDist('robots.txt');
assert.ok(robots.includes('User-agent: *'));
assert.ok(robots.includes('Allow: /'));
assert.ok(robots.includes('Sitemap: https://fogapps.com/sitemap.xml'));

// 3. Validate preserved AdSense verification files
const adsTxt = readDist('ads.txt');
assert.ok(adsTxt.includes('pub-3846232431974349'), 'dist/ads.txt must preserve AdSense publisher');

// 4. Validate all 16 static localized HTML pages
const seenTitles = new Set();
const seenDescriptions = new Set();
let englishTitle = '';
let englishH1 = '';

for (const loc of LOCALES) {
  const filename = loc.id === 'en' ? 'index.html' : `${loc.id}.html`;
  const canonical = loc.id === 'en' ? 'https://fogapps.com/' : `https://fogapps.com/${loc.id}`;

  // Ensure no trailing-slash directory index.html collides with <locale>.html on Cloudflare
  if (loc.id !== 'en') {
    assert.ok(
      !fs.existsSync(path.join(distDir, loc.id, 'index.html')),
      `dist/${loc.id}/index.html must not exist (use flat ${loc.id}.html for no-trailing-slash canonical)`,
    );
  }

  const html = readDist(filename);
  assert.ok(
    html.includes(`<html lang="${loc.htmlLang}" dir="${loc.dir}">`),
    `dist/${filename} missing exact <html lang="${loc.htmlLang}" dir="${loc.dir}">`,
  );
  assert.ok(
    html.includes('<meta name="google-adsense-account" content="ca-pub-3846232431974349" />'),
    `dist/${filename} must preserve AdSense verification meta`,
  );
  assert.ok(
    html.includes(`<link rel="canonical" href="${canonical}" />`),
    `dist/${filename} missing self canonical ${canonical}`,
  );
  assert.ok(
    html.includes(`<meta property="og:url" content="${canonical}" />`),
    `dist/${filename} missing matching og:url ${canonical}`,
  );

  // Reciprocal 16 locales + x-default hreflang links
  const alternates = Array.from(
    html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)" \/>/g),
    ([, hreflang, href]) => ({ hreflang, href }),
  );
  assert.equal(alternates.length, LOCALES.length + 1, `dist/${filename} must emit 17 hreflang links`);
  assert.ok(
    alternates.some((a) => a.hreflang === 'x-default' && a.href === 'https://fogapps.com/'),
    `dist/${filename} missing x-default hreflang`,
  );
  for (const target of LOCALES) {
    const targetHref =
      target.id === 'en' ? 'https://fogapps.com/' : `https://fogapps.com/${target.id}`;
    assert.ok(
      alternates.some((a) => a.hreflang === target.hreflang && a.href === targetHref),
      `dist/${filename} missing reciprocal hreflang=${target.hreflang}`,
    );
  }

  // Distinct localized title & description
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const desc = html.match(/<meta name="description" content="([^"]+)" \/>/)?.[1];
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]?.replace(/<[^>]+>/g, ' ').trim();
  assert.ok(title && title.length > 10, `dist/${filename} missing title`);
  assert.ok(desc && desc.length > 30, `dist/${filename} missing description`);
  assert.ok(h1 && h1.length > 5, `dist/${filename} missing pre-JS <h1>`);
  assert.ok(!html.includes('<div id="root"></div>'), `dist/${filename} must contain pre-JS fallback`);
  assert.ok(!seenTitles.has(title), `Duplicate title across locales: ${title}`);
  assert.ok(!seenDescriptions.has(desc), `Duplicate description across locales: ${desc}`);
  seenTitles.add(title);
  seenDescriptions.add(desc);

  // Crawl-friendly blog (before GitHub), LinkedIn, and X (after GitHub) footer links
  const blogLinkNeedle =
    'href="https://blog.wh1isper.top/" hreflang="zh-Hans" target="_blank" rel="noopener noreferrer"';
  const linkedinLinkNeedle =
    'href="https://www.linkedin.com/in/zhongsheng-ji-07aa432a6/" lang="en" dir="ltr" target="_blank" rel="noopener noreferrer"';
  const xLinkNeedle =
    'href="https://x.com/wh1isper_" aria-label="X (@wh1isper_)" lang="en" dir="ltr" target="_blank" rel="noopener noreferrer"';
  const blogIdx = html.indexOf(blogLinkNeedle);
  const footerGithubIdx = html.lastIndexOf('href="https://github.com/Wh1isper"');
  const linkedinIdx = html.indexOf(linkedinLinkNeedle);
  const xIdx = html.indexOf(xLinkNeedle);
  assert.ok(blogIdx !== -1, `dist/${filename} missing crawlable zh-Hans blog link`);
  assert.ok(linkedinIdx !== -1, `dist/${filename} missing crawlable LinkedIn link`);
  assert.ok(xIdx !== -1, `dist/${filename} missing crawlable X link`);
  assert.ok(
    footerGithubIdx !== -1 &&
      blogIdx < footerGithubIdx &&
      footerGithubIdx < linkedinIdx &&
      linkedinIdx < xIdx,
    `dist/${filename} footer links must follow Blog -> GitHub -> LinkedIn -> X order`,
  );

  if (loc.id === 'en') {
    englishTitle = title;
    englishH1 = h1;
    assert.ok(html.includes('href="https://tools.fogapps.com/"'), 'English page missing clean tools link');
  } else {
    assert.notEqual(title, englishTitle, `dist/${filename} title fell back to English`);
    assert.notEqual(h1, englishH1, `dist/${filename} <h1> fell back to English`);
    assert.ok(
      html.includes(`href="https://tools.fogapps.com/${loc.id}"`),
      `dist/${filename} missing localized tools.fogapps.com/${loc.id} link`,
    );
    assert.ok(
      html.includes(`href="https://tools.fogapps.com/${loc.id}/data"`),
      `dist/${filename} missing localized tools.fogapps.com/${loc.id}/data link`,
    );
    const preload = html.match(/<link rel="modulepreload" crossorigin href="(\/assets\/[^"]+\.js)" \/>/)?.[1];
    assert.ok(preload, `dist/${filename} missing modulepreload for ${loc.id} dictionary chunk`);
    assert.ok(
      fs.existsSync(path.join(distDir, preload.slice(1))),
      `dist/${filename} modulepreload target ${preload} does not exist`,
    );
  }
}

// 5. Validate no /en.html exists (English is strictly unprefixed /)
assert.ok(!fs.existsSync(path.join(distDir, 'en.html')), 'dist/en.html must not exist');

// 6. Validate dist/404.html (real noindex 404 with app bundle for localized rendering, no canonical/hreflang)
const notFoundHtml = readDist('404.html');
assert.ok(notFoundHtml.includes('<meta name="robots" content="noindex" />'), '404.html must include noindex');
assert.ok(!notFoundHtml.includes('rel="canonical"'), '404.html must not emit canonical');
assert.ok(!notFoundHtml.includes('hreflang='), '404.html must not emit hreflang');
assert.ok(notFoundHtml.includes('href="/"'), '404.html must link back to /');
assert.ok(
  /<script type="module"[^>]+src="\/assets\/index-[^"]+\.js"/.test(notFoundHtml),
  '404.html must include built app bundle so unknown paths render localized 404',
);

console.log(
  `dist SEO verification passed for ${LOCALES.length} localized routes, reciprocal hreflang, sitemap, robots, ads.txt and 404`,
);
