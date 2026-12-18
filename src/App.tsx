import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  MailIcon,
  PixelCardAI,
  PixelCardSystems,
  PixelCardWeb,
  PixelFogEmblem,
  StampSceneFog,
  StampSceneSisyphus,
  StampSceneTerminal,
} from './components/Icons';
import {
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  DOMAIN_DISPLAY,
  GITHUB_URL,
  SITE_COPY,
  type CapabilityId,
  type StampSceneId,
} from './i18n/content';
import {
  persistLocale,
  resolveInitialLocale,
  syncDocumentMeta,
  type Locale,
} from './i18n/locale';

function formatShenzhenTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Shanghai',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return 'UTC+8';
  }
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback for non-secure contexts
    }
  }

  if (typeof document === 'undefined') {
    return false;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  textarea.style.pointerEvents = 'none';
  document.body.appendChild(textarea);
  textarea.select();

  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

function renderStampScene(id: StampSceneId) {
  const cls = 'h-full w-full block';
  switch (id) {
    case 'fog':
      return <StampSceneFog className={cls} />;
    case 'sisyphus':
      return <StampSceneSisyphus className={cls} />;
    case 'stack':
      return <StampSceneTerminal className={cls} />;
  }
}

function getCardAccent(id: CapabilityId): { bg: string; icon: ReactNode } {
  switch (id) {
    case 'ai':
      return {
        bg: 'bg-mint',
        icon: <PixelCardAI className="h-4 w-4 shrink-0" />,
      };
    case 'web':
      return {
        bg: 'bg-sky',
        icon: <PixelCardWeb className="h-4 w-4 shrink-0" />,
      };
    case 'systems':
      return {
        bg: 'bg-tangerine',
        icon: <PixelCardSystems className="h-4 w-4 shrink-0" />,
      };
  }
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(resolveInitialLocale);
  const [copied, setCopied] = useState(false);
  const [copyStatusMessage, setCopyStatusMessage] = useState('');
  const [szTime, setSzTime] = useState<string>(formatShenzhenTime);
  const [sceneIndex, setSceneIndex] = useState(0);

  const copyTimerRef = useRef<number | null>(null);
  const copy = SITE_COPY[locale];
  const activeScene = copy.stamp.scenes[sceneIndex];

  useEffect(() => {
    syncDocumentMeta(copy.htmlLang, copy.title, copy.description);
  }, [copy.htmlLang, copy.title, copy.description]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setSzTime(formatShenzhenTime());
    }, 30_000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  function handleLocaleChange(nextLocale: Locale) {
    if (nextLocale === locale) {
      return;
    }
    setLocale(nextLocale);
    persistLocale(nextLocale);
  }

  async function handleCopyEmail() {
    const ok = await copyTextToClipboard(CONTACT_EMAIL);

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }

    if (ok) {
      setCopied(true);
      setCopyStatusMessage(copy.hero.copiedAnnouncement);
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    } else {
      setCopied(false);
      setCopyStatusMessage(copy.hero.copyFailedAnnouncement);
    }
  }

  function handleNextScene() {
    setSceneIndex((prev) => (prev + 1) % copy.stamp.scenes.length);
  }

  return (
    <div className="dot-grid-canvas flex min-h-screen flex-col overflow-x-clip text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:border-2 focus:border-ink focus:bg-mint focus:px-3 focus:py-1.5 focus:text-sm focus:font-bold focus:text-ink"
      >
        {copy.nav.skipToContent}
      </a>

      <span className="sr-only" role="status" aria-live="polite">
        {copyStatusMessage}
      </span>

      {/* Floating Minimal Header on Mist Dot-Grid Canvas */}
      <header className="w-full pt-5 sm:pt-7">
        <div className="mx-auto flex max-w-[960px] items-center justify-between gap-3 px-5 sm:px-8">
          <a
            href="#top"
            className="inline-flex min-w-0 items-center gap-2.5 text-ink no-underline"
          >
            <PixelFogEmblem className="h-7 w-7 shrink-0 shadow-[2px_2px_0_#111111]" />
            <span className="text-base font-black tracking-[-0.03em] text-ink sm:text-[17px]">
              Wh1isper
            </span>
            <span className="hidden border-2 border-ink bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-ink shadow-[2px_2px_0_#111111] sm:inline-block">
              {DOMAIN_DISPLAY}
            </span>
          </a>

          <div className="flex shrink-0 items-center gap-2.5">
            <div className="hidden items-center gap-1.5 border-2 border-ink bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-ink shadow-[2px_2px_0_#111111] sm:inline-flex">
              <span aria-hidden="true" className="h-2 w-2 bg-[#16A34A]" />
              <span>
                {copy.nav.cityLabel} {szTime}
              </span>
            </div>

            <div
              role="group"
              aria-label={copy.nav.languageGroupLabel}
              className="inline-flex border-2 border-ink bg-white text-xs font-bold shadow-[2px_2px_0_#111111]"
            >
              <button
                type="button"
                onClick={() => handleLocaleChange('en')}
                aria-pressed={locale === 'en'}
                className={`cursor-pointer px-2.5 py-1 transition-colors ${
                  locale === 'en'
                    ? 'bg-ink text-white'
                    : 'text-ink hover:bg-mint/45'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => handleLocaleChange('zh')}
                aria-pressed={locale === 'zh'}
                className={`cursor-pointer border-l-2 border-ink px-2.5 py-1 transition-colors ${
                  locale === 'zh'
                    ? 'bg-ink text-white'
                    : 'text-ink hover:bg-mint/45'
                }`}
              >
                中文
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Centered Neo-Brutalist Bento Stack */}
      <main
        id="main-content"
        className="mx-auto flex w-full max-w-[960px] flex-1 flex-col justify-center gap-5 px-5 py-7 sm:px-8 sm:py-9"
      >
        {/* Block 1: Main Hero Identity Bento Card */}
        <section
          id="top"
          aria-labelledby="hero-heading"
          className="neo-hero-card bg-white p-6 sm:p-8 lg:p-9"
        >
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-8">
            {/* Left ~66%: Human Greeting, Bio, Electric Mint Email + White GitHub */}
            <div className="md:col-span-7 lg:col-span-8">
              <h1
                id="hero-heading"
                className="text-[1.75rem] leading-[1.2] font-black tracking-[-0.03em] text-ink sm:text-[2.125rem] lg:text-[2.25rem]"
              >
                <span className="block">{copy.hero.headlineLine1}</span>
                <span className="mt-0.5 block text-ink-muted">
                  {copy.hero.headlineLine2}
                </span>
              </h1>

              <p className="mt-5 max-w-[34rem] text-[15px] leading-[1.72] text-ink-muted sm:text-[15.5px]">
                {copy.hero.bio}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {/* Primary Electric Mint Split Control: mailto + Copy */}
                <div className="neo-btn inline-flex items-stretch bg-mint text-sm font-bold text-ink">
                  <a
                    href={CONTACT_EMAIL_HREF}
                    className="inline-flex items-center gap-2 px-3.5 py-2.5 text-ink no-underline transition-colors hover:bg-mint-hover focus-visible:outline-offset-[-4px]"
                  >
                    <MailIcon className="h-4 w-4 shrink-0" />
                    <span className="font-mono text-[13px] font-bold">
                      {CONTACT_EMAIL}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copy.hero.copyAriaLabel}
                    className={`inline-flex cursor-pointer items-center gap-1.5 border-l-2 border-ink px-3 py-2.5 text-xs font-bold transition-colors focus-visible:outline-offset-[-4px] ${
                      copied
                        ? 'bg-sky text-ink'
                        : 'bg-mint text-ink hover:bg-mint-hover'
                    }`}
                  >
                    {copied ? (
                      <CheckIcon className="h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <CopyIcon className="h-3.5 w-3.5 shrink-0" />
                    )}
                    <span className="whitespace-nowrap">
                      {copied ? copy.hero.copiedButton : copy.hero.copyButton}
                    </span>
                  </button>
                </div>

                {/* Secondary Crisp White GitHub Button */}
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-btn inline-flex items-center gap-2 bg-white px-4 py-2.5 text-sm font-bold text-ink no-underline hover:bg-mist-panel"
                >
                  <GitHubIcon className="h-4 w-4 shrink-0" />
                  <span>{copy.hero.githubButton}</span>
                  <ArrowRightIcon className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </div>

            {/* Right ~34%: Original Interactive 8-bit Pixel Stamp Console */}
            <div className="md:col-span-5 lg:col-span-4">
              <div className="neo-stamp-shell mx-auto max-w-[300px] bg-mist-panel md:ml-auto md:mr-0">
                {/* Stamp Top Meta Strip */}
                <div className="flex items-center justify-between border-b-2 border-ink bg-white px-3 py-1.5 font-mono text-[11px] font-bold text-ink">
                  <span>
                    0{sceneIndex + 1}/0{copy.stamp.scenes.length} ·{' '}
                    {activeScene.code}
                  </span>
                  <div
                    aria-hidden="true"
                    className="flex items-center gap-1"
                  >
                    {copy.stamp.scenes.map((scene, idx) => (
                      <span
                        key={scene.id}
                        className={`h-2 w-2 border-[1.5px] border-ink ${
                          idx === sceneIndex ? 'bg-ink' : 'bg-white'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Clickable 24x16 Pixel Art Viewport */}
                <button
                  type="button"
                  onClick={handleNextScene}
                  aria-label={copy.stamp.cycleAriaLabel}
                  className="group block w-full cursor-pointer overflow-hidden bg-white p-0 text-left focus-visible:outline-offset-[-3px]"
                >
                  <div
                    key={activeScene.id}
                    className="stamp-scene aspect-[3/2] w-full"
                  >
                    {renderStampScene(activeScene.id)}
                  </div>
                </button>

                {/* Stamp Caption + Tactile Cycle Action */}
                <div className="flex items-end justify-between gap-2.5 border-t-2 border-ink bg-white px-3 py-2.5">
                  <div className="min-h-[2.625rem] min-w-0 flex-1">
                    <p
                      className={`text-xs leading-[1.45] font-bold text-ink ${
                        activeScene.id === 'sisyphus'
                          ? 'font-serif italic'
                          : ''
                      }`}
                    >
                      {activeScene.caption}
                    </p>
                    {activeScene.subline && (
                      <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                        {activeScene.subline}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleNextScene}
                    className="shrink-0 cursor-pointer border-[1.5px] border-ink bg-mist-panel px-2 py-1 font-mono text-[11px] font-bold text-ink shadow-[2px_2px_0_#111111] transition-transform duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-mint/60 active:translate-x-0.5 active:translate-y-0.5"
                  >
                    {copy.stamp.nextButton}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Block 2: 3-Column Capability Cartridge Cards */}
        <section
          aria-label={copy.capabilities.regionLabel}
          className="grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {copy.capabilities.items.map((item, idx) => {
            const accent = getCardAccent(item.id);
            return (
              <article
                key={`${locale}-${item.id}`}
                style={{ animationDelay: `${idx * 55}ms` }}
                className="neo-bento-card card-reveal flex flex-col bg-white"
              >
                <div
                  className={`flex h-9 items-center justify-between border-b-2 border-ink px-4 ${accent.bg}`}
                >
                  <span className="inline-flex items-center gap-2 text-ink">
                    {accent.icon}
                  </span>
                  <span className="font-mono text-xs font-extrabold text-ink">
                    {item.index}
                  </span>
                </div>

                <div className="flex-1 p-5">
                  <h2 className="text-[15.5px] font-extrabold tracking-[-0.015em] text-ink">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-[13.5px] leading-[1.65] text-ink-muted">
                    {item.body}
                  </p>
                </div>
              </article>
            );
          })}
        </section>
      </main>

      {/* Block 3: Minimal Grounded Footer */}
      <footer className="w-full pb-5 pt-2 sm:pb-6">
        <div className="mx-auto flex max-w-[960px] flex-col items-start justify-between gap-2 px-5 font-mono text-xs text-ink-subtle sm:flex-row sm:items-center sm:px-8">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-bold text-ink">
              Wh1isper · {DOMAIN_DISPLAY}
            </span>
            <span aria-hidden="true">/</span>
            <span>{copy.footer.note}</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={CONTACT_EMAIL_HREF}
              className="text-ink-muted underline-offset-4 hover:text-ink hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted underline-offset-4 hover:text-ink hover:underline"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
