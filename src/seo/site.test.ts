import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createServer } from 'vite';
import { describe, expect, test } from 'vitest';
import { ALL_MESSAGES } from '../i18n/all-messages';
import { SUPPORTED_LOCALES } from '../i18n/locale';
import {
  SITEMAP_URL,
  buildCanonicalUrl,
  generateRobotsTxt,
  generateSitemapXml,
  getAlternateLinks,
  getPublicPaths,
  renderNotFoundHtml,
  renderRouteHtml,
} from './site';

const TEMPLATE_HTML = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');

describe('fogapps.com 16-locale static SEO HTML, hreflang, sitemap, and robots', () => {
  test('emits 16 canonical paths with unprefixed English root and flat non-en prefixes', () => {
    const paths = getPublicPaths();
    expect(paths).toHaveLength(16);
    expect(paths[0]).toBe('/');
    expect(paths).not.toContain('/en');
    expect(paths).toContain('/zh-cn');
    expect(paths).toContain('/zh-tw');
    expect(paths).toContain('/pt-br');
    expect(paths).toContain('/ar');
  });

  test('generates clean Sitemap 0.9 XML and robots.txt', () => {
    const xml = generateSitemapXml();
    const locs = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);
    expect(locs).toEqual(SUPPORTED_LOCALES.map((l) => buildCanonicalUrl(l.id)));
    expect(xml).not.toContain('<priority>');
    expect(xml).not.toContain('<changefreq>');
    expect(xml).not.toContain('<lastmod>');

    const robots = generateRobotsTxt();
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain(`Sitemap: ${SITEMAP_URL}`);
  });

  test('renders reciprocal 16+1 hreflang, self canonical, lang/dir, AdSense meta, and localized pre-JS content', () => {
    const alternates = getAlternateLinks();
    expect(alternates).toHaveLength(17);
    expect(alternates.find((a) => a.hreflang === 'zh-Hans')?.href).toBe(
      'https://fogapps.com/zh-cn',
    );
    expect(alternates.find((a) => a.hreflang === 'zh-Hant')?.href).toBe(
      'https://fogapps.com/zh-tw',
    );
    expect(alternates.find((a) => a.hreflang === 'pt-BR')?.href).toBe(
      'https://fogapps.com/pt-br',
    );
    expect(alternates.find((a) => a.hreflang === 'x-default')?.href).toBe('https://fogapps.com/');

    const arHtml = renderRouteHtml(TEMPLATE_HTML, 'ar', {
      preloadChunk: '/assets/ar-test1234.js',
    });
    expect(arHtml).toContain('<html lang="ar" dir="rtl">');
    expect(arHtml).toContain('<link rel="canonical" href="https://fogapps.com/ar" />');
    expect(arHtml).toContain('<link rel="alternate" hreflang="zh-Hans" href="https://fogapps.com/zh-cn" />');
    expect(arHtml).toContain('<link rel="alternate" hreflang="x-default" href="https://fogapps.com/" />');
    expect(arHtml).toContain('<meta name="google-adsense-account" content="ca-pub-3846232431974349" />');
    expect(arHtml).toContain('<link rel="modulepreload" crossorigin href="/assets/ar-test1234.js" />');
    expect(arHtml).toContain(ALL_MESSAGES.ar.hero.headlineLine1);
    expect(arHtml).toContain('href="https://tools.fogapps.com/ar/data"');
    expect(arHtml).toContain(
      `href="https://blog.wh1isper.top/" hreflang="zh-Hans" target="_blank" rel="noopener noreferrer"`,
    );
    expect(arHtml).toContain(`>${ALL_MESSAGES.ar.footer.blogLink}</a>`);
    const arGithubIdx = arHtml.lastIndexOf('href="https://github.com/Wh1isper"');
    const arLinkedinIdx = arHtml.indexOf(
      'href="https://www.linkedin.com/in/zhongsheng-ji-07aa432a6/" lang="en" dir="ltr" target="_blank" rel="noopener noreferrer"',
    );
    const arXIdx = arHtml.indexOf(
      'href="https://x.com/wh1isper_" aria-label="X (@wh1isper_)" lang="en" dir="ltr" target="_blank" rel="noopener noreferrer"',
    );
    expect(arHtml.indexOf('href="https://blog.wh1isper.top/"')).toBeLessThan(arGithubIdx);
    expect(arLinkedinIdx).toBeGreaterThan(arGithubIdx);
    expect(arXIdx).toBeGreaterThan(arLinkedinIdx);
    expect(arHtml).toContain('>LinkedIn</a>');
    expect(arHtml).toContain('>X</a>');

    const enHtml = renderRouteHtml(TEMPLATE_HTML, 'en');
    expect(enHtml).toContain('<html lang="en" dir="ltr">');
    expect(enHtml).toContain('<link rel="canonical" href="https://fogapps.com/" />');
    expect(enHtml).toContain('href="https://tools.fogapps.com/"');
    expect(enHtml).toContain(
      `href="https://blog.wh1isper.top/" hreflang="zh-Hans" target="_blank" rel="noopener noreferrer"`,
    );
    expect(enHtml).toContain(`>${ALL_MESSAGES.en.footer.blogLink}</a>`);
    expect(enHtml).not.toContain('?lang=');

    const notFoundHtml = renderNotFoundHtml(TEMPLATE_HTML);
    expect(notFoundHtml).toContain('<meta name="robots" content="noindex" />');
    expect(notFoundHtml).not.toContain('rel="canonical"');
    expect(notFoundHtml).not.toContain('hreflang=');
    expect(notFoundHtml).toContain('Nothing here.');
    expect(notFoundHtml).toContain('src="/src/main.tsx"');
  });

  test('vite plugin closeBundle is a no-op when closing a non-build middleware dev server', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'fogapps-home-vite-'));
    const sentinelHtml = '<!doctype html><html lang="en"><head><title>sentinel</title></head><body>ok</body></html>';
    const indexPath = path.join(tmpDir, 'index.html');
    fs.writeFileSync(indexPath, sentinelHtml, 'utf8');

    try {
      const server = await createServer({
        configFile: path.resolve(process.cwd(), 'vite.config.ts'),
        logLevel: 'silent',
        server: { middlewareMode: true },
        optimizeDeps: { noDiscovery: true },
        build: { outDir: tmpDir },
      });
      await server.close();

      expect(fs.readFileSync(indexPath, 'utf8')).toBe(sentinelHtml);
      expect(fs.existsSync(path.join(tmpDir, '404.html'))).toBe(false);
      expect(fs.existsSync(path.join(tmpDir, 'sitemap.xml'))).toBe(false);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});
