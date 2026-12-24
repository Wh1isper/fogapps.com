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
  PixelToolboxIcon,
  StampSceneSisyphus,
} from './components/Icons';
import { LanguageSwitcher, type LanguageChoice } from './components/LanguageSwitcher';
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
  type CapabilityId,
} from './i18n/content';
import { loadMessages } from './i18n/loader';
import {
  buildCrossSiteUrl,
  buildHomePath,
  buildUrlPreservingOtherParams,
  detectBrowserLocale,
  getLocaleMeta,
  parseSitePath,
  planLocaleLoad,
  saveLocalePreference,
  syncDocumentMeta,
  type LocaleId,
  type LocaleLoadAction,
  type LocalePreference,
} from './i18n/locale';
import type { Messages } from './i18n/messages/en';
import { buildCanonicalUrl, getAlternateLinks } from './seo/urls';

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

interface AppProps {
  initialKind: 'home' | 'not-found';
  initialLocale: LocaleId;
  initialPreference: LocalePreference;
  initialMessages: Messages;
  initialFailedLocale: LocaleId | null;
}

export default function App({
  initialKind,
  initialLocale,
  initialPreference,
  initialMessages,
  initialFailedLocale,
}: AppProps) {
  const [routeKind, setRouteKind] = useState<'home' | 'not-found'>(initialKind);
  const [locale, setLocale] = useState<LocaleId>(initialLocale);
  const [preference, setPreference] = useState<LocalePreference>(initialPreference);
  const [messages, setMessages] = useState<Messages>(initialMessages);
  const [loadingLocale, setLoadingLocale] = useState(false);
  const [failedLoad, setFailedLoad] = useState<LocaleLoadAction | null>(() =>
    initialFailedLocale ? { kind: 'passive', locale: initialFailedLocale } : null,
  );
  const [copied, setCopied] = useState(false);
  const [copyStatusMessage, setCopyStatusMessage] = useState('');
  const [szTime, setSzTime] = useState<string>(formatShenzhenTime);
  const [pushing, setPushing] = useState(false);

  const copyTimerRef = useRef<number | null>(null);
  const pushTimerRef = useRef<number | null>(null);
  const switchSeqRef = useRef(0);
  const routeKindRef = useRef<'home' | 'not-found'>(routeKind);
  routeKindRef.current = routeKind;
  const preferenceRef = useRef(preference);
  preferenceRef.current = preference;

  const browserLocale = detectBrowserLocale(
    typeof navigator !== 'undefined' ? navigator.languages : undefined,
    typeof navigator !== 'undefined' ? navigator.language : undefined,
  );
  const localeMeta = getLocaleMeta(locale);

  useEffect(() => {
    if (routeKind === 'not-found') {
      syncDocumentMeta({
        locale,
        title: `404 — ${messages.notFound.title} | Wh1isper · ${DOMAIN_DISPLAY}`,
        description: messages.notFound.description,
        ogTitle: `404 — ${messages.notFound.title}`,
        ogDescription: messages.notFound.description,
        twitterTitle: `404 — ${messages.notFound.title}`,
        twitterDescription: messages.notFound.description,
        canonicalUrl: null,
        alternates: [],
        robots: 'noindex',
      });
      return;
    }

    syncDocumentMeta({
      locale,
      title: messages.seo.title,
      description: messages.seo.description,
      ogTitle: messages.seo.ogTitle,
      ogDescription: messages.seo.ogDescription,
      twitterTitle: messages.seo.ogTitle,
      twitterDescription: messages.seo.twitterDescription,
      canonicalUrl: buildCanonicalUrl(locale),
      alternates: getAlternateLinks(),
      robots: null,
    });
  }, [locale, messages, routeKind]);

  async function applyLocaleLoad(action: LocaleLoadAction) {
    const browser = detectBrowserLocale(navigator.languages, navigator.language);
    const plan = planLocaleLoad(action, browser);

    const seq = ++switchSeqRef.current;
    setLoadingLocale(true);

    try {
      const loaded = await loadMessages(plan.targetLocale);
      if (seq !== switchSeqRef.current) {
        return;
      }

      if (plan.persistPreference) {
        saveLocalePreference(plan.persistPreference);
        setPreference(plan.persistPreference);
      }
      setLocale(plan.targetLocale);
      setMessages(loaded);
      setFailedLoad(null);
      setLoadingLocale(false);

      if (plan.updateUrl && routeKindRef.current === 'home') {
        const nextUrl = buildUrlPreservingOtherParams(
          buildHomePath(plan.targetLocale),
          window.location.search,
          window.location.hash,
        );
        try {
          window.history.replaceState(null, '', nextUrl);
        } catch {
          // Ignore history API restrictions
        }
      }
    } catch {
      if (seq !== switchSeqRef.current) {
        return;
      }
      // Keep current language, URL, and stored preference intact on failure.
      setFailedLoad(action);
      setLoadingLocale(false);
    }
  }

  useEffect(() => {
    function handlePopState() {
      const parsed = parseSitePath(window.location.pathname);
      routeKindRef.current = parsed.kind;
      setRouteKind(parsed.kind);
      const currentPref = preferenceRef.current;
      const targetLocale =
        parsed.pathLocale ??
        (currentPref.mode === 'explicit'
          ? currentPref.locale
          : detectBrowserLocale(navigator.languages, navigator.language));

      void applyLocaleLoad({ kind: 'passive', locale: targetLocale });
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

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

  function handleLanguageSelect(choice: LanguageChoice) {
    void applyLocaleLoad({ kind: 'manual', choice });
  }

  async function handleCopyEmail() {
    const ok = await copyTextToClipboard(CONTACT_EMAIL);

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }

    if (ok) {
      setCopied(true);
      setCopyStatusMessage(messages.hero.copiedAnnouncement);
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    } else {
      setCopied(false);
      setCopyStatusMessage(messages.hero.copyFailedAnnouncement);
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

  const allToolsHref = buildCrossSiteUrl(TOOLS_ORIGIN, '/', locale, preference);

  return (
    <div
      lang={localeMeta.htmlLang}
      dir={localeMeta.dir}
      className="dot-grid-canvas flex min-h-screen flex-col overflow-x-clip text-ink"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:border-2 focus:border-ink focus:bg-mint focus:px-3 focus:py-1.5 focus:text-sm focus:font-bold focus:text-ink"
      >
        {messages.nav.skipToContent}
      </a>

      <span className="sr-only" role="status" aria-live="polite">
        {copyStatusMessage}
      </span>

      {/* Floating Minimal Header on Mist Dot-Grid Canvas */}
      <header data-testid="header" className="w-full pt-5 sm:pt-7">
        <div className="mx-auto flex max-w-[960px] items-center justify-between gap-2 px-4 sm:gap-3 sm:px-8">
          <a
            href={routeKind === 'home' ? '#top' : buildHomePath(locale)}
            lang="en"
            dir="ltr"
            className="inline-flex shrink-0 items-center gap-2 text-ink no-underline sm:gap-2.5"
          >
            <PixelFogEmblem className="h-7 w-7 shrink-0 shadow-[2px_2px_0_#111111]" />
            <span className="text-base font-black tracking-[-0.03em] whitespace-nowrap text-ink sm:text-[17px]">
              Wh1isper
            </span>
            <span className="hidden border-2 border-ink bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-ink shadow-[2px_2px_0_#111111] sm:inline-block">
              {DOMAIN_DISPLAY}
            </span>
          </a>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <a
              href={allToolsHref}
              data-testid="nav-tools"
              className="inline-flex h-[30px] shrink-0 items-center gap-1.5 border-2 border-ink bg-mint px-2 text-xs font-extrabold whitespace-nowrap text-ink no-underline shadow-[2px_2px_0_#111111] transition-colors hover:bg-mint-hover sm:px-2.5"
            >
              <PixelToolboxIcon className="hidden h-3.5 w-3.5 shrink-0 sm:block" />
              <span>{messages.nav.toolsLink}</span>
            </a>

            <div
              data-testid="clock-pill"
              className="hidden h-[30px] items-center justify-center gap-1.5 border-2 border-ink bg-white px-2.5 font-mono text-[11px] font-bold text-ink shadow-[2px_2px_0_#111111] md:inline-flex"
            >
              <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-[#16A34A]" />
              <span className="whitespace-nowrap">{messages.nav.cityLabel}</span>
              <span dir="ltr" className="tabular-nums">
                {szTime}
              </span>
            </div>

            <LanguageSwitcher
              displayLocale={locale}
              preference={preference}
              browserLocale={browserLocale}
              ariaLabel={messages.nav.languageLabel}
              followBrowserTemplate={messages.nav.followBrowser}
              loading={loadingLocale}
              onSelect={handleLanguageSelect}
            />
          </div>
        </div>
      </header>

      {failedLoad && (
        <div className="mx-auto mt-3 w-full max-w-[960px] px-5 sm:px-8">
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-2 border-2 border-ink bg-rose-soft px-3.5 py-2 text-xs font-bold text-ink shadow-[3px_3px_0_#111111]"
          >
            <span>{messages.nav.loadError}</span>
            <button
              type="button"
              onClick={() => {
                void applyLocaleLoad(failedLoad);
              }}
              className="cursor-pointer border-2 border-ink bg-white px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-ink hover:bg-mint-soft"
            >
              {messages.nav.retry}
            </button>
          </div>
        </div>
      )}

      {/* Main Centered Neo-Brutalist Bento Stack */}
      <main
        id="main-content"
        className="mx-auto flex w-full max-w-[960px] flex-1 flex-col justify-center gap-5 px-4 py-7 sm:px-8 sm:py-9"
      >
        {routeKind === 'not-found' ? (
          <section className="neo-hero-card mx-auto w-full max-w-md bg-white">
            <div
              dir="ltr"
              className="flex items-center justify-between border-b-2 border-ink bg-mint px-4 py-2 font-mono text-xs font-bold text-ink"
            >
              <span>404</span>
              <span>{DOMAIN_DISPLAY}</span>
            </div>
            <div className="p-6 sm:p-7">
              <h1 className="text-2xl font-black tracking-[-0.03em] text-ink">
                {messages.notFound.title}
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                {messages.notFound.description}
              </p>
              <div className="mt-6">
                <a
                  href={buildHomePath(locale)}
                  className="neo-btn inline-flex h-[42px] items-center gap-2 bg-mint px-4 text-sm font-extrabold text-ink no-underline hover:bg-mint-hover"
                >
                  <span>{messages.notFound.backButton}</span>
                  <ArrowRightIcon className="h-4 w-4 shrink-0 rtl:rotate-180" />
                </a>
              </div>
            </div>
          </section>
        ) : (
          <>
            {/* Block 1: Main Hero Identity Bento Card */}
            <section
              id="top"
              data-testid="hero-card"
              aria-labelledby="hero-heading"
              className="neo-hero-card flex items-center bg-white p-5 sm:p-8 lg:p-9"
            >
              <div className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-8">
                {/* Left ~66%: Human Greeting, Bio, Electric Mint Email + White GitHub */}
                <div className="md:col-span-7 lg:col-span-8">
                  <h1
                    id="hero-heading"
                    data-testid="h1"
                    className="text-[1.5rem] leading-[1.24] font-black tracking-[-0.03em] text-ink sm:text-[2.0625rem] lg:text-[2.1875rem]"
                  >
                    <span className="block">{messages.hero.headlineLine1}</span>
                    <span className="mt-0.5 block text-ink-muted">
                      {messages.hero.headlineLine2}
                    </span>
                  </h1>

                  <p
                    data-testid="bio"
                    className="mt-4 max-w-[34rem] text-[15px] leading-[1.72] text-ink-muted sm:text-[15.5px]"
                  >
                    {messages.hero.bio}
                  </p>

                  <div
                    data-testid="actions"
                    className="mt-6 flex flex-wrap items-center gap-3"
                  >
                    {/* Primary Electric Mint Split Control: full email always visible; compact icon copy on <sm */}
                    <div className="neo-btn inline-flex h-[44px] max-w-full items-stretch bg-mint text-sm font-bold text-ink">
                      <a
                        href={CONTACT_EMAIL_HREF}
                        lang="en"
                        dir="ltr"
                        className="inline-flex items-center gap-2 px-3 text-ink no-underline transition-colors hover:bg-mint-hover focus-visible:outline-offset-[-4px] sm:px-3.5"
                      >
                        <MailIcon className="h-4 w-4 shrink-0" />
                        <span className="font-mono text-[13px] font-bold whitespace-nowrap">
                          {CONTACT_EMAIL}
                        </span>
                      </a>
                      <button
                        type="button"
                        data-testid="copy-btn"
                        onClick={() => void handleCopyEmail()}
                        aria-label={messages.hero.copyAriaLabel}
                        title={copied ? messages.hero.copiedButton : messages.hero.copyButton}
                        className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 border-s-2 border-ink px-2.5 text-xs font-bold transition-colors focus-visible:outline-offset-[-4px] sm:px-3 ${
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
                        <span className="hidden place-items-center whitespace-nowrap sm:inline-grid">
                          <span
                            aria-hidden={copied}
                            className={`col-start-1 row-start-1 ${
                              !copied
                                ? 'visible'
                                : 'invisible pointer-events-none select-none'
                            }`}
                          >
                            {messages.hero.copyButton}
                          </span>
                          <span
                            aria-hidden={!copied}
                            className={`col-start-1 row-start-1 ${
                              copied
                                ? 'visible'
                                : 'invisible pointer-events-none select-none'
                            }`}
                          >
                            {messages.hero.copiedButton}
                          </span>
                        </span>
                      </button>
                    </div>

                    {/* Secondary Crisp White GitHub Button */}
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      lang="en"
                      dir="ltr"
                      className="neo-btn inline-flex h-[44px] items-center gap-2 bg-white px-4 text-sm font-bold text-ink no-underline hover:bg-mist-panel"
                    >
                      <GitHubIcon className="h-4 w-4 shrink-0" />
                      <span>{messages.hero.githubButton}</span>
                      <ArrowRightIcon className="h-4 w-4 shrink-0" />
                    </a>
                  </div>
                </div>

                {/* Right ~34%: Single Clean Pixel Sisyphus Frame (CAMUS) */}
                <div className="md:col-span-5 lg:col-span-4">
                  <div
                    data-testid="stamp"
                    className="neo-stamp-shell mx-auto max-w-[292px] bg-mist-panel md:ms-auto md:me-0"
                  >
                    <div
                      lang="en"
                      dir="ltr"
                      className="flex items-center justify-between border-b-2 border-ink bg-white px-3 py-1.5 font-mono text-[11px] font-bold text-ink"
                    >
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
                      aria-label={messages.hero.stampAriaLabel}
                      className="block w-full cursor-pointer overflow-hidden bg-white p-0 text-start focus-visible:outline-offset-[-3px]"
                    >
                      <div className="aspect-[3/2] w-full">
                        <StampSceneSisyphus
                          pushing={pushing}
                          className="block h-full w-full"
                        />
                      </div>
                    </button>

                    <div className="border-t-2 border-ink bg-white px-3 py-2.5 text-center">
                      <p
                        lang="fr"
                        dir="ltr"
                        className="font-serif text-[12.5px] italic font-bold text-ink"
                      >
                        &ldquo;{CAMUS_QUOTE}&rdquo;
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Block 2: Compact Horizontal Developer Tools Entry */}
            <section
              data-testid="tools-spotlight"
              aria-labelledby="tools-spotlight-heading"
              className="neo-bento-card card-reveal overflow-hidden bg-white"
            >
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6">
                <div className="flex min-w-0 items-start gap-3.5">
                  <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center border-2 border-ink bg-lavender shadow-[2px_2px_0_#111111]">
                    <PixelToolboxIcon className="h-6 w-6" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2
                        id="tools-spotlight-heading"
                        className="text-base leading-6 font-black tracking-[-0.02em] text-ink sm:text-[17px]"
                      >
                        {messages.toolsSpotlight.title}
                      </h2>
                      <span
                        lang="en"
                        dir="ltr"
                        className="border-2 border-ink bg-mist-panel px-1.5 py-0.5 font-mono text-[11px] font-bold text-ink"
                      >
                        {TOOLS_DOMAIN_DISPLAY}
                      </span>
                    </div>

                    <p className="mt-1.5 max-w-[38rem] text-[13.5px] leading-[1.6] text-ink-muted">
                      {messages.toolsSpotlight.summary}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {FEATURED_TOOLS.map((tool) => (
                        <a
                          key={tool.path}
                          href={buildCrossSiteUrl(TOOLS_ORIGIN, tool.path, locale, preference)}
                          className="inline-flex h-7 items-center gap-1.5 border-2 border-ink bg-mist-panel px-2.5 font-mono text-[11.5px] font-bold text-ink no-underline transition-colors hover:bg-mint/55"
                        >
                          <span lang="en" dir="ltr" className="text-ink-subtle">
                            {tool.path}
                          </span>
                          <span className="font-sans font-extrabold whitespace-nowrap text-ink">
                            {messages.toolsSpotlight.featured[tool.key]}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="shrink-0 self-start sm:self-center">
                  <a
                    href={allToolsHref}
                    data-testid="tools-all-cta"
                    className="neo-btn inline-flex h-[42px] items-center gap-2 bg-mint px-4 text-sm font-extrabold whitespace-nowrap text-ink no-underline hover:bg-mint-hover"
                  >
                    <span>{messages.toolsSpotlight.allToolsButton}</span>
                    <ArrowRightIcon className="h-4 w-4 shrink-0 rtl:rotate-180" />
                  </a>
                </div>
              </div>
            </section>

            {/* Block 3: 3-Column Capability Cartridge Cards */}
            <section
              aria-label={messages.capabilities.regionLabel}
              className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3"
            >
              {CAPABILITY_ITEMS.map((item, idx) => {
                const content = messages.capabilities.items[item.id];
                const accent = getCardAccent(item.id);
                return (
                  <article
                    key={item.id}
                    data-testid={`cap${idx + 1}`}
                    style={{ animationDelay: `${idx * 55}ms` }}
                    className="neo-bento-card card-reveal flex flex-col bg-white"
                  >
                    <div
                      dir="ltr"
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
                        {content.title}
                      </h2>
                      <p className="mt-2 text-[13.5px] leading-[1.65] text-ink-muted">
                        {content.body}
                      </p>
                    </div>
                  </article>
                );
              })}
            </section>
          </>
        )}
      </main>

      {/* Block 4: Minimal Grounded Footer */}
      <footer data-testid="footer" className="w-full pt-2 pb-5 sm:pb-6">
        <div className="mx-auto flex max-w-[960px] flex-col items-start justify-between gap-2 px-5 font-mono text-xs leading-5 text-ink-subtle sm:flex-row sm:items-center sm:px-8">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span lang="en" dir="ltr" className="font-bold text-ink">
              Wh1isper · {DOMAIN_DISPLAY}
            </span>
            <span aria-hidden="true">/</span>
            <span className="whitespace-nowrap">{messages.footer.note}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 sm:gap-x-4">
            <a
              href={CONTACT_EMAIL_HREF}
              lang="en"
              dir="ltr"
              className="text-ink-muted underline-offset-4 hover:text-ink hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
            <a
              href={BLOG_URL}
              hrefLang="zh-Hans"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted underline-offset-4 hover:text-ink hover:underline"
            >
              {messages.footer.blogLink}
            </a>
            <a
              href={GITHUB_URL}
              lang="en"
              dir="ltr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted underline-offset-4 hover:text-ink hover:underline"
            >
              GitHub
            </a>
            <span className="inline-flex items-center gap-x-2.5 sm:gap-x-4">
              <a
                href={LINKEDIN_URL}
                lang="en"
                dir="ltr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-muted underline-offset-4 hover:text-ink hover:underline"
              >
                LinkedIn
              </a>
              <a
                href={X_URL}
                aria-label="X (@wh1isper_)"
                lang="en"
                dir="ltr"
                target="_blank"
                rel="noopener noreferrer"
                className="-mx-1.5 -my-1 inline-flex items-center px-1.5 py-1 text-ink-muted underline-offset-4 hover:text-ink hover:underline"
              >
                X
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
