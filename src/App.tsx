import { useEffect, useRef, useState } from 'react';
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  MailIcon,
  PixelAvatarBot,
  PixelAvatarSystem,
  PixelAvatarWeb,
  PixelAvatarWh1isper,
  PixelCloudLogo,
  StickerFogCloud,
  StickerSisyphus,
  StickerTerminalSpark,
} from './components/Icons';
import {
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  DOMAIN_DISPLAY,
  GITHUB_URL,
  SITE_COPY,
  type FeedEntry,
  type StickerId,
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

function renderEntryAvatar(id: FeedEntry['id']) {
  const cls = 'h-7 w-7 shrink-0';
  switch (id) {
    case 'ai':
      return <PixelAvatarBot className={cls} />;
    case 'web':
      return <PixelAvatarWeb className={cls} />;
    case 'systems':
      return <PixelAvatarSystem className={cls} />;
  }
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(resolveInitialLocale);
  const [copied, setCopied] = useState(false);
  const [copyStatusMessage, setCopyStatusMessage] = useState('');
  const [szTime, setSzTime] = useState<string>(formatShenzhenTime);
  const [activeSticker, setActiveSticker] = useState<StickerId | null>(null);
  const [boopedSticker, setBoopedSticker] = useState<StickerId | null>(null);

  const copyTimerRef = useRef<number | null>(null);
  const boopTimerRef = useRef<number | null>(null);
  const windowAreaRef = useRef<HTMLDivElement | null>(null);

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
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setActiveSticker(null);
      }
    }

    function handlePointerDown(event: MouseEvent) {
      if (
        windowAreaRef.current &&
        event.target instanceof Node &&
        !windowAreaRef.current.contains(event.target)
      ) {
        setActiveSticker(null);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      if (boopTimerRef.current !== null) {
        window.clearTimeout(boopTimerRef.current);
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

  function handleStickerClick(id: StickerId) {
    setActiveSticker((prev) => (prev === id ? null : id));
    setBoopedSticker(id);

    if (boopTimerRef.current !== null) {
      window.clearTimeout(boopTimerRef.current);
    }
    boopTimerRef.current = window.setTimeout(() => {
      setBoopedSticker(null);
    }, 280);
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-cream text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:border-2 focus:border-ink focus:bg-sun focus:px-3 focus:py-1.5 focus:text-sm focus:font-bold focus:text-ink"
      >
        {copy.nav.skipToContent}
      </a>

      <span className="sr-only" role="status" aria-live="polite">
        {copyStatusMessage}
      </span>

      {/* Top Sunshine Yellow Navigation Bar */}
      <header className="w-full border-b-2 border-ink bg-sun">
        <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-3 px-4 sm:h-[60px] sm:px-8">
          <a
            href="#top"
            className="inline-flex min-w-0 items-center gap-2.5 text-ink no-underline"
          >
            <PixelCloudLogo className="h-7 w-7 shrink-0" />
            <span className="text-base font-black tracking-[-0.03em] text-ink sm:text-lg">
              Wh1isper
            </span>
            <span className="hidden border-[1.5px] border-ink bg-cream px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink sm:inline-block">
              {DOMAIN_DISPLAY}
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="flex shrink-0 items-center gap-2 sm:gap-2.5"
          >
            <div
              role="group"
              aria-label={copy.nav.languageGroupLabel}
              className="inline-flex border-2 border-ink bg-cream text-xs font-bold shadow-[2px_2px_0_#111111]"
            >
              <button
                type="button"
                onClick={() => handleLocaleChange('en')}
                aria-pressed={locale === 'en'}
                className={`cursor-pointer px-2 py-1 transition-colors ${
                  locale === 'en'
                    ? 'bg-ink text-cream'
                    : 'text-ink hover:bg-sun/60'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => handleLocaleChange('zh')}
                aria-pressed={locale === 'zh'}
                className={`cursor-pointer border-l-2 border-ink px-2 py-1 transition-colors ${
                  locale === 'zh'
                    ? 'bg-ink text-cream'
                    : 'text-ink hover:bg-sun/60'
                }`}
              >
                中文
              </button>
            </div>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn-sm hidden items-center gap-1.5 bg-white px-3 py-1 text-xs font-bold text-ink no-underline sm:inline-flex"
            >
              <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
              <span>{copy.nav.githubButton}</span>
            </a>

            <a
              href={CONTACT_EMAIL_HREF}
              className="neo-btn-sm inline-flex items-center gap-1.5 bg-pink px-2.5 py-1 text-xs font-bold text-ink no-underline hover:bg-pink-hover sm:px-3"
            >
              <MailIcon className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden md:inline">{copy.nav.emailButton}</span>
              <span className="md:hidden">
                {locale === 'zh' ? '邮件' : 'Email'}
              </span>
            </a>
          </nav>
        </div>
      </header>

      {/* Main Single-Viewport Two-Column Hero */}
      <main
        id="main-content"
        className="mx-auto flex w-full max-w-[1160px] flex-1 items-center px-5 py-12 sm:px-10 lg:py-16"
      >
        <section
          id="top"
          aria-labelledby="hero-heading"
          className="grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Column: Crisp Headline, 2-Line Bio, Mechanical Action Buttons */}
          <div className="lg:col-span-5">
            <p className="inline-block border-[1.5px] border-ink bg-white px-2.5 py-1 font-mono text-xs font-semibold tracking-tight text-ink shadow-[2px_2px_0_#111111]">
              {copy.hero.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="mt-6 text-[2.75rem] leading-[1.08] font-black tracking-[-0.035em] text-ink sm:text-[3.5rem]"
            >
              {copy.hero.headlineLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>

            <div className="mt-6 space-y-1 text-[15px] leading-[1.65] text-ink-muted sm:text-base">
              <p>{copy.hero.bioLine1}</p>
              <p>{copy.hero.bioLine2}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {/* Primary Pink Split Control: mailto + one-click Copy */}
              <div className="neo-btn inline-flex items-stretch bg-pink text-sm font-bold text-ink">
                <a
                  href={CONTACT_EMAIL_HREF}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 text-ink no-underline transition-colors hover:bg-pink-hover focus-visible:outline-offset-[-4px]"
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
                      ? 'bg-sun text-ink'
                      : 'bg-pink text-ink hover:bg-pink-hover'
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

              {/* Secondary White Button: GitHub */}
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-btn inline-flex items-center gap-2 bg-white px-4 py-2.5 text-sm font-bold text-ink no-underline hover:bg-cream"
              >
                <GitHubIcon className="h-4 w-4 shrink-0" />
                <span>{copy.hero.githubButton}</span>
                <ArrowRightIcon className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Right Column: Retro OS Channel Window + 3 Playful Pixel Stickers */}
          <div className="lg:col-span-7">
            <div
              ref={windowAreaRef}
              className="relative mx-auto max-w-[540px] pt-11 pb-6 sm:px-6 lg:ml-auto lg:mr-0"
            >
              {/* Sticker 1 (Top-left floating above window, like Raft's blue crystal) */}
              <div className="absolute -top-2 left-3 z-20 sm:-top-3 sm:left-4">
                <button
                  type="button"
                  onClick={() => handleStickerClick('fog')}
                  aria-label={copy.stickers.fog.ariaLabel}
                  aria-expanded={activeSticker === 'fog'}
                  className={`cursor-pointer p-0 focus-visible:outline-offset-4 ${
                    boopedSticker === 'fog' ? 'sticker-boop' : 'sticker-a'
                  }`}
                >
                  <StickerFogCloud className="h-11 w-11 shadow-[3px_3px_0_#111111] sm:h-12 sm:w-12" />
                </button>

                {activeSticker === 'fog' && (
                  <div
                    role="note"
                    className="bubble-pop absolute top-13 left-0 z-30 w-52 border-2 border-ink bg-white p-2.5 text-xs shadow-[3px_3px_0_#111111] sm:left-2"
                  >
                    <p className="font-mono font-bold text-ink">
                      {copy.stickers.fog.quote}
                    </p>
                    <p className="mt-0.5 text-ink-muted">
                      {copy.stickers.fog.subline}
                    </p>
                  </div>
                )}
              </div>

              {/* Main Retro OS Channel Window */}
              <div className="neo-window relative z-10 bg-white">
                {/* Window Header Bar */}
                <div className="flex items-center justify-between gap-2 border-b-2 border-ink px-3.5 py-2.5 sm:px-4">
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center border-2 border-ink bg-sun font-mono text-xs font-black text-ink"
                    >
                      #
                    </span>
                    <span className="truncate text-sm font-bold text-ink">
                      {copy.window.channelName}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5">
                    {/* Retro square window indicators: ■ □ □ */}
                    <div
                      aria-hidden="true"
                      className="hidden items-center gap-1 sm:flex"
                    >
                      <span className="h-2 w-2 bg-ink" />
                      <span className="h-2 w-2 border-[1.5px] border-ink bg-white" />
                      <span className="h-2 w-2 border-[1.5px] border-ink bg-white" />
                    </div>

                    {/* Framed live Shenzhen clock + status pill */}
                    <div className="inline-flex items-center gap-1.5 border-2 border-ink bg-white px-2 py-0.5 font-mono text-[11px] font-bold text-ink shadow-[2px_2px_0_#111111]">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 bg-[#22C55E]"
                      />
                      <span>
                        {copy.window.cityLabel} {szTime}
                      </span>
                      <span
                        aria-hidden="true"
                        className="hidden text-ink-subtle sm:inline"
                      >
                        ·
                      </span>
                      <span className="hidden sm:inline">
                        {copy.window.statusLabel}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Window Message Feed */}
                <div
                  key={locale}
                  className="space-y-4 px-4 pt-5 pb-10 sm:px-5 sm:pt-6 sm:pb-12"
                >
                  {copy.window.entries.map((entry, idx) => (
                    <article
                      key={entry.id}
                      style={{ animationDelay: `${idx * 65}ms` }}
                      className="feed-item flex items-start gap-3"
                    >
                      {renderEntryAvatar(entry.id)}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-2">
                          <h2 className="text-[13px] font-extrabold text-ink">
                            {entry.author}
                          </h2>
                          <span className="font-mono text-[11px] text-ink-subtle">
                            {entry.tag}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[13px] leading-[1.55] text-ink-muted sm:text-[13.5px]">
                          {entry.body}
                        </p>
                      </div>
                    </article>
                  ))}

                  {/* Fourth Entry: Authentic Wh1isper Sign-off + Links + Blinking Pixel Cursor */}
                  <div
                    style={{ animationDelay: '200ms' }}
                    className="feed-item flex items-start gap-3 border-t border-dashed border-ink/20 pt-4"
                  >
                    <PixelAvatarWh1isper className="h-7 w-7 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-[13px] font-extrabold text-ink">
                          {copy.window.closerAuthor}
                        </span>
                        <span className="font-mono text-[11px] text-ink-subtle">
                          {copy.window.closerTag}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[13px] leading-[1.6] text-ink sm:text-[13.5px]">
                        {copy.window.closerBeforeGithub}
                        <a
                          href={GITHUB_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-ink underline decoration-2 underline-offset-2 hover:bg-sun"
                        >
                          {copy.window.closerGithubText}
                        </a>
                        {copy.window.closerBetween}
                        <a
                          href={CONTACT_EMAIL_HREF}
                          className="font-mono font-bold text-ink underline decoration-2 underline-offset-2 hover:bg-pink/50"
                        >
                          {CONTACT_EMAIL}
                        </a>
                        {copy.window.closerAfterEmail}
                        <span
                          aria-hidden="true"
                          className="pixel-cursor ml-1 inline-block h-3.5 w-2 translate-y-0.5 bg-ink"
                        />
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sticker 2 (Bottom-left corner: Pixel Sisyphus — Camus Easter Egg) */}
              <div className="absolute bottom-0 left-0 z-20 sm:left-1">
                <button
                  type="button"
                  onClick={() => handleStickerClick('sisyphus')}
                  aria-label={copy.stickers.sisyphus.ariaLabel}
                  aria-expanded={activeSticker === 'sisyphus'}
                  className={`cursor-pointer p-0 focus-visible:outline-offset-4 ${
                    boopedSticker === 'sisyphus' ? 'sticker-boop' : 'sticker-b'
                  }`}
                >
                  <StickerSisyphus className="h-11 w-11 shadow-[3px_3px_0_#111111] sm:h-12 sm:w-12" />
                </button>

                {activeSticker === 'sisyphus' && (
                  <div
                    role="note"
                    className="bubble-pop absolute bottom-14 left-0 z-30 w-60 border-2 border-ink bg-white p-2.5 text-xs shadow-[3px_3px_0_#111111]"
                  >
                    <p className="font-serif italic font-bold text-ink">
                      &ldquo;{copy.stickers.sisyphus.quote}&rdquo;
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-ink-muted">
                      {copy.stickers.sisyphus.subline}
                    </p>
                  </div>
                )}
              </div>

              {/* Sticker 3 (Bottom-right corner: Pixel Terminal Spark) */}
              <div className="absolute right-0 bottom-0 z-20 sm:right-1">
                <button
                  type="button"
                  onClick={() => handleStickerClick('terminal')}
                  aria-label={copy.stickers.terminal.ariaLabel}
                  aria-expanded={activeSticker === 'terminal'}
                  className={`cursor-pointer p-0 focus-visible:outline-offset-4 ${
                    boopedSticker === 'terminal' ? 'sticker-boop' : 'sticker-c'
                  }`}
                >
                  <StickerTerminalSpark className="h-11 w-11 shadow-[3px_3px_0_#111111] sm:h-12 sm:w-12" />
                </button>

                {activeSticker === 'terminal' && (
                  <div
                    role="note"
                    className="bubble-pop absolute right-0 bottom-14 z-30 w-56 border-2 border-ink bg-white p-2.5 text-xs shadow-[3px_3px_0_#111111]"
                  >
                    <p className="font-mono font-bold text-ink">
                      {copy.stickers.terminal.quote}
                    </p>
                    <p className="mt-0.5 text-ink-muted">
                      {copy.stickers.terminal.subline}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Bottom Footer */}
      <footer className="w-full border-t border-ink/15">
        <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-2 px-5 py-4 font-mono text-xs text-ink-subtle sm:flex-row sm:items-center sm:px-10">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-bold text-ink">
              Wh1isper · {DOMAIN_DISPLAY}
            </span>
            <span aria-hidden="true">/</span>
            <span>{copy.footer.location}</span>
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
