import fs from 'node:fs';
import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { SUPPORTED_LOCALES, isNonEnglishLocaleId, type LocaleId } from './src/i18n/locale';
import {
  generateRobotsTxt,
  generateSitemapXml,
  renderNotFoundHtml,
  renderRouteHtml,
} from './src/seo/site';

function localizedSeoStaticPlugin(): Plugin {
  let outDir = 'dist';
  let isBuild = false;
  const localeChunks = new Map<LocaleId, string>();

  return {
    name: 'fogapps-com-localized-seo-static',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
      isBuild = config.command === 'build';
    },
    generateBundle(_options, bundle) {
      localeChunks.clear();
      for (const output of Object.values(bundle)) {
        if (output.type !== 'chunk' || !output.facadeModuleId) continue;
        const normalizedId = output.facadeModuleId.split(path.sep).join('/');
        const match = normalizedId.match(/\/src\/i18n\/messages\/([a-z-]+)\.ts$/);
        if (match && isNonEnglishLocaleId(match[1])) {
          localeChunks.set(match[1], `/${output.fileName}`);
        }
      }
    },
    closeBundle() {
      if (!isBuild) {
        return;
      }
      const indexPath = path.join(outDir, 'index.html');
      if (!fs.existsSync(indexPath)) {
        return;
      }

      const templateHtml = fs.readFileSync(indexPath, 'utf8');

      for (const entry of SUPPORTED_LOCALES) {
        const preloadChunk = entry.id === 'en' ? undefined : localeChunks.get(entry.id);
        const html = renderRouteHtml(templateHtml, entry.id, { preloadChunk });
        const filename = entry.id === 'en' ? 'index.html' : `${entry.id}.html`;
        fs.writeFileSync(path.join(outDir, filename), html, 'utf8');
      }

      fs.writeFileSync(path.join(outDir, '404.html'), renderNotFoundHtml(templateHtml), 'utf8');
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), generateSitemapXml(), 'utf8');
      fs.writeFileSync(path.join(outDir, 'robots.txt'), generateRobotsTxt(), 'utf8');
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = new URL(req.url ?? '/', 'http://127.0.0.1');
        const pathname = url.pathname;

        if (pathname === '/') {
          next();
          return;
        }

        // Serve exact static files (e.g., /sitemap.xml, /robots.txt, /ads.txt, /favicon.svg, /assets/*)
        const exactFile = path.join(outDir, pathname.slice(1));
        if (fs.existsSync(exactFile) && fs.statSync(exactFile).isFile()) {
          next();
          return;
        }

        // Mirror Cloudflare auto-trailing-slash: /zh-cn -> zh-cn.html, /zh-cn/ -> 307 /zh-cn
        const normalized = pathname.replace(/\/+$/, '');
        const candidateHtml = path.join(outDir, `${normalized.slice(1)}.html`);
        if (fs.existsSync(candidateHtml) && fs.statSync(candidateHtml).isFile()) {
          if (pathname.endsWith('/')) {
            res.statusCode = 307;
            res.setHeader('Location', normalized + url.search);
            res.end();
            return;
          }
          res.statusCode = 200;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(fs.readFileSync(candidateHtml, 'utf8'));
          return;
        }

        // Mirror Cloudflare not_found_handling: "404-page"
        const notFoundHtml = path.join(outDir, '404.html');
        if (fs.existsSync(notFoundHtml)) {
          res.statusCode = 404;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(fs.readFileSync(notFoundHtml, 'utf8'));
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localizedSeoStaticPlugin()],
});
