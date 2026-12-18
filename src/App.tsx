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
  StampSceneSisyphus,
} from './components/Icons';
import {
  CAMUS_QUOTE,
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  DOMAIN_DISPLAY,
  GITHUB_URL,
  SITE_COPY,
  type CapabilityId,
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
  const [pushing, setPushing] = useState(false);

  const copyTimerRef = useRef<number | null>(null);
  const pushTimerRef = useRef<number | null>(null);
  const copy = SITE_COPY[locale];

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
      if (pushTimerRef.current !== null) {
        window.clearTimeout(pushTimerRef.current);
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

  function handleSisyphusNudge() {
    if (pushTimerRef.current !== null) {
      window.clearTimeout(pushTimerRef.current);
    }
    setPushing(false);
    window.requestAnimationFrame(() => {
      setPushing(true);
      pushTimerRef.current = window.setTimeout(() => {
        setPushing(false);
      }, 280);
    });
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
            {/* Fixed-width city/time pill prevents horizontal jump between EN and ZH */}
            <div
              data-testid="clock-pill"
              className="hidden h-[30px] w-[144px] items-center justify-center gap-1.5 border-2 border-ink bg-white font-mono text-[11px] font-bold text-ink shadow-[2px_2px_0_#111111] sm:inline-flex"
            >
              <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-[#16A34A]" />
              <span className="whitespace-nowrap">
                {copy.nav.cityLabel} {szTime}
              </span>
            </div>

            <div
              role="group"
              aria-label={copy.nav.languageGroupLabel}
              className="inline-flex h-[30px] border-2 border-ink bg-white text-xs font-bold shadow-[2px_2px_0_#111111]"
            >
              <button
                type="button"
                onClick={() => handleLocaleChange('en')}
                aria-pressed={locale === 'en'}
                className={`flex w-[42px] cursor-pointer items-center justify-center transition-colors ${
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
                className={`flex w-[42px] cursor-pointer items-center justify-center border-l-2 border-ink transition-colors ${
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
        {/* Block 1: Main Hero Identity Bento Card (fixed desktop height eliminates EN<->ZH shift) */}
        <section
          id="top"
          data-testid="hero-card"
          aria-labelledby="hero-heading"
          className="neo-hero-card flex items-center bg-white p-6 sm:p-8 lg:p-9 md:min-h-[324px]"
        >
          <div className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-8">
            {/* Left ~66%: Human Greeting, Bio, Electric Mint Email + White GitHub */}
            <div className="md:col-span-7 lg:col-span-8">
              <h1
                id="hero-heading"
                className="text-[1.6875rem] leading-[1.24] font-black tracking-[-0.03em] text-ink sm:text-[2.0625rem] lg:text-[2.1875rem] md:min-h-[88px]"
              >
                <span className="block">{copy.hero.headlineLine1}</span>
                <span className="mt-0.5 block text-ink-muted">
                  {copy.hero.headlineLine2}
                </span>
              </h1>

              <p className="mt-4 max-w-[34rem] text-[15px] leading-[1.72] text-ink-muted sm:text-[15.5px] md:min-h-[82px]">
                {copy.hero.bio}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {/* Primary Electric Mint Split Control: mailto + fixed-width Copy */}
                <div className="neo-btn inline-flex h-[44px] items-stretch bg-mint text-sm font-bold text-ink">
                  <a
                    href={CONTACT_EMAIL_HREF}
                    className="inline-flex items-center gap-2 px-3.5 text-ink no-underline transition-colors hover:bg-mint-hover focus-visible:outline-offset-[-4px]"
                  >
                    <MailIcon className="h-4 w-4 shrink-0" />
                    <span className="font-mono text-[13px] font-bold">
                      {CONTACT_EMAIL}
                    </span>
                  </a>
                  <button
                    type="button"
                    data-testid="copy-btn"
                    onClick={handleCopyEmail}
                    aria-label={copy.hero.copyAriaLabel}
                    className={`inline-flex w-[96px] cursor-pointer items-center justify-center gap-1.5 border-l-2 border-ink text-xs font-bold transition-colors focus-visible:outline-offset-[-4px] ${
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
                  className="neo-btn inline-flex h-[44px] items-center gap-2 bg-white px-4 text-sm font-bold text-ink no-underline hover:bg-mist-panel"
                >
                  <GitHubIcon className="h-4 w-4 shrink-0" />
                  <span>{copy.hero.githubButton}</span>
                  <ArrowRightIcon className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </div>

            {/* Right ~34%: Single Clean Pixel Sisyphus Frame (CAMUS) */}
            <div className="md:col-span-5 lg:col-span-4">
              <div className="neo-stamp-shell mx-auto max-w-[292px] bg-mist-panel md:ml-auto md:mr-0">
                <div className="flex items-center justify-between border-b-2 border-ink bg-white px-3 py-1.5 font-mono text-[11px] font-bold text-ink">
                  <span>CAMUS</span>
                  <div aria-hidden="true" className="flex items-center gap-1">
                    <span className="h-2 w-2 bg-ink" />
                    <span className="h-2 w-2 border-[1.5px] border-ink bg-white" />
                    <span className="h-2 w-2 border-[1.5px] border-ink bg-white" />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSisyphusNudge}
                  aria-label={copy.hero.stampAriaLabel}
                  className="block w-full cursor-pointer overflow-hidden bg-white p-0 text-left focus-visible:outline-offset-[-3px]"
                >
                  <div className="aspect-[3/2] w-full">
                    <StampSceneSisyphus
                      pushing={pushing}
                      className="block h-full w-full"
                    />
                  </div>
                </button>

                <div className="border-t-2 border-ink bg-white px-3 py-2.5 text-center">
                  <p className="font-serif text-[12.5px] italic font-bold text-ink">
                    &ldquo;{CAMUS_QUOTE}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Block 2: 3-Column Capability Cartridge Cards (uniform fixed desktop height) */}
        <section
          aria-label={copy.capabilities.regionLabel}
          className="grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {copy.capabilities.items.map((item, idx) => {
            const accent = getCardAccent(item.id);
            return (
              <article
                key={item.id}
                data-testid={`cap-card-${item.id}`}
                style={{ animationDelay: `${idx * 55}ms` }}
                className="neo-bento-card card-reveal flex flex-col bg-white md:min-h-[184px]"
              >
                <div
                  className={`flex h-9 shrink-0 items-center justify-between border-b-2 border-ink px-4 ${accent.bg}`}
                >
                  <span className="inline-flex items-center gap-2 text-ink">
                    {accent.icon}
                  </span>
                  <span className="font-mono text-xs font-extrabold text-ink">
                    {item.index}
                  </span>
                </div>

                <div className="flex-1 p-5">
                  <h2 className="text-[15.5px] leading-6 font-extrabold tracking-[-0.015em] text-ink">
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
      <footer className="w-full pt-2 pb-5 sm:pb-6">
        <div className="mx-auto flex max-w-[960px] flex-col items-start justify-between gap-2 px-5 font-mono text-xs leading-5 text-ink-subtle sm:flex-row sm:items-center sm:px-8">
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
