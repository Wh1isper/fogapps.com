import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  FogMark,
  GitHubIcon,
  MailIcon,
} from './components/Icons';
import {
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  DOMAIN_DISPLAY,
  GITHUB_DISPLAY,
  GITHUB_URL,
  SITE_COPY,
} from './i18n/content';
import {
  persistLocale,
  resolveInitialLocale,
  syncDocumentMeta,
  type Locale,
} from './i18n/locale';

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy fallback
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

export default function App() {
  const [locale, setLocale] = useState<Locale>(resolveInitialLocale);
  const [copied, setCopied] = useState(false);
  const [copyStatusMessage, setCopyStatusMessage] = useState('');
  const copyTimerRef = useRef<number | null>(null);

  const copy = SITE_COPY[locale];

  useEffect(() => {
    syncDocumentMeta(copy.htmlLang, copy.title, copy.description);
  }, [copy.htmlLang, copy.title, copy.description]);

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

  return (
    <div className="relative min-h-screen overflow-x-clip bg-mist-bg text-ink">
      {/* Subtle atmospheric mist canvas */}
      <div
        aria-hidden="true"
        className="mist-atmosphere pointer-events-none fixed inset-0 -z-20"
      />
      <div
        aria-hidden="true"
        className="mist-grid pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px]"
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-3.5 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {copy.nav.skipToContent}
      </a>

      {/* Accessible status announcements for clipboard feedback */}
      <span className="sr-only" role="status" aria-live="polite">
        {copyStatusMessage}
      </span>

      {/* Top navigation bar */}
      <header className="sticky top-0 z-30 border-b border-mist-border/80 bg-mist-bg/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[960px] items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="group inline-flex items-center gap-2.5 rounded-md py-1 text-ink no-underline"
          >
            <FogMark className="h-7 w-7 shrink-0 transition-transform duration-200 group-hover:scale-[1.03]" />
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-ink">
              {copy.hero.name}
            </span>
            <span
              aria-hidden="true"
              className="hidden text-mist-border-strong sm:inline"
            >
              /
            </span>
            <span className="hidden font-mono text-xs tracking-tight text-ink-muted sm:inline">
              {DOMAIN_DISPLAY}
            </span>
          </a>

          <div
            role="group"
            aria-label={copy.nav.languageGroupLabel}
            className="inline-flex items-center rounded-lg border border-mist-border bg-white/80 p-0.5 text-xs font-medium shadow-[0_1px_2px_rgba(18,24,32,0.03)]"
          >
            <button
              type="button"
              onClick={() => handleLocaleChange('en')}
              aria-pressed={locale === 'en'}
              className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors ${
                locale === 'en'
                  ? 'bg-ink text-white'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => handleLocaleChange('zh')}
              aria-pressed={locale === 'zh'}
              className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors ${
                locale === 'zh'
                  ? 'bg-ink text-white'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              中文
            </button>
          </div>
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto max-w-[960px] px-5 sm:px-8"
      >
        {/* Hero */}
        <section
          id="top"
          className="pt-14 pb-16 sm:pt-24 sm:pb-20"
          aria-labelledby="hero-heading"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-mist-border bg-white/75 px-3.5 py-1.5 backdrop-blur-sm">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent"
            />
            <span className="font-mono text-xs tracking-tight text-ink-secondary">
              {copy.hero.role}
            </span>
          </div>

          <h1
            id="hero-heading"
            className="mt-7 text-4xl font-semibold tracking-[-0.035em] text-ink sm:text-[3.25rem] sm:leading-[1.08]"
          >
            {copy.hero.name}
          </h1>

          <p className="mt-5 max-w-[40rem] text-lg leading-[1.65] font-normal tracking-[-0.01em] text-ink-secondary sm:text-[1.25rem]">
            {copy.hero.lead}
          </p>

          <p className="mt-4 max-w-[38rem] text-sm leading-[1.75] text-ink-muted sm:text-[0.9375rem]">
            {copy.hero.note}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={CONTACT_EMAIL_HREF}
              className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-white shadow-[0_1px_2px_rgba(18,24,32,0.12)] transition-colors hover:bg-[#232f3d]"
            >
              <MailIcon className="h-4 w-4 shrink-0" />
              <span>{copy.hero.emailCta}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
                copied
                  ? 'border-accent/40 bg-mist-tint text-accent'
                  : 'border-mist-border bg-white/85 text-ink hover:border-mist-border-strong hover:bg-white'
              }`}
            >
              {copied ? (
                <CheckIcon className="h-4 w-4 shrink-0" />
              ) : (
                <CopyIcon className="h-4 w-4 shrink-0 text-ink-muted" />
              )}
              <span>{copied ? copy.hero.copied : copy.hero.copyEmail}</span>
            </button>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-mist-border bg-white/65 px-4 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:border-mist-border-strong hover:bg-white hover:text-ink"
            >
              <GitHubIcon className="h-4 w-4 shrink-0" />
              <span>{copy.hero.githubCta}</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
            </a>
          </div>
        </section>

        {/* Section 01: Three collaboration areas */}
        <section
          id="focus"
          aria-labelledby="services-heading"
          className="border-t border-mist-border py-14 sm:py-20"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
              {copy.services.index} — {copy.services.label}
            </p>
            <h2
              id="services-heading"
              className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-[1.75rem]"
            >
              {copy.services.heading}
            </h2>
            <p className="mt-3 text-sm leading-[1.75] text-ink-secondary sm:text-[0.9375rem]">
              {copy.services.intro}
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 divide-y divide-mist-border overflow-hidden rounded-xl border border-mist-border bg-white/75 backdrop-blur-sm md:grid-cols-3 md:divide-x md:divide-y-0">
            {copy.services.items.map((item) => (
              <article
                key={item.index}
                className="flex flex-col justify-between p-6 transition-colors hover:bg-white/95 sm:p-7"
              >
                <div>
                  <span className="font-mono text-xs tracking-wider text-ink-muted">
                    {item.index}
                  </span>
                  <h3 className="mt-4 text-base font-semibold leading-snug tracking-[-0.015em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-ink-secondary">
                    {item.summary}
                  </p>
                </div>

                <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-mist-border/75 pt-4">
                  {item.capabilities.map((capability) => (
                    <li
                      key={capability}
                      className="rounded-md border border-mist-border/90 bg-mist-bg/85 px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                    >
                      {capability}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Section 02: GitHub code funnel (no portfolio showcase) */}
        <section
          id="work"
          aria-labelledby="work-heading"
          className="border-t border-mist-border py-14 sm:py-20"
        >
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-7">
              <p className="font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
                {copy.work.index} — {copy.work.label}
              </p>
              <h2
                id="work-heading"
                className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-[1.75rem]"
              >
                {copy.work.heading}
              </h2>
              <p className="mt-4 text-sm leading-[1.8] text-ink-secondary sm:text-[0.9375rem]">
                {copy.work.body}
              </p>
            </div>

            <div className="md:col-span-5 md:pt-7">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-xl border border-mist-border bg-white/80 p-6 backdrop-blur-sm transition-colors hover:border-mist-border-strong hover:bg-white"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-mist-border bg-mist-bg text-ink">
                    <GitHubIcon className="h-5 w-5" />
                  </div>
                  <ArrowUpRightIcon className="h-4 w-4 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                </div>

                <p className="mt-5 font-mono text-sm font-medium text-ink">
                  {GITHUB_DISPLAY}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {copy.work.cardSubtitle}
                </p>

                <div className="mt-5 flex items-center gap-1.5 border-t border-mist-border/80 pt-4 text-xs font-medium text-accent">
                  <span>{copy.work.cardAction}</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* Section 03: Contact (Email + GitHub only) */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="border-t border-mist-border py-14 sm:py-20"
        >
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-5">
              <p className="font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
                {copy.contact.index} — {copy.contact.label}
              </p>
              <h2
                id="contact-heading"
                className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-[1.75rem]"
              >
                {copy.contact.heading}
              </h2>
              <p className="mt-4 text-sm leading-[1.8] text-ink-secondary sm:text-[0.9375rem]">
                {copy.contact.body}
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-mist-border bg-white/80 backdrop-blur-sm md:col-span-7 md:mt-7">
              <div className="divide-y divide-mist-border">
                {/* Email row */}
                <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] tracking-[0.1em] text-ink-muted uppercase">
                      {copy.contact.emailLabel}
                    </p>
                    <a
                      href={CONTACT_EMAIL_HREF}
                      className="mt-1 inline-block font-mono text-sm font-medium text-ink underline-offset-4 hover:underline sm:text-[0.9375rem]"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        copied
                          ? 'border-accent/40 bg-mist-tint text-accent'
                          : 'border-mist-border bg-mist-bg/70 text-ink-secondary hover:border-mist-border-strong hover:bg-white hover:text-ink'
                      }`}
                    >
                      {copied ? (
                        <CheckIcon className="h-3.5 w-3.5" />
                      ) : (
                        <CopyIcon className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {copied
                          ? copy.contact.copied
                          : copy.contact.copyEmail}
                      </span>
                    </button>

                    <a
                      href={CONTACT_EMAIL_HREF}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#232f3d]"
                    >
                      <MailIcon className="h-3.5 w-3.5" />
                      <span>{copy.contact.sendEmail}</span>
                    </a>
                  </div>
                </div>

                {/* GitHub row */}
                <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] tracking-[0.1em] text-ink-muted uppercase">
                      {copy.contact.githubLabel}
                    </p>
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block font-mono text-sm font-medium text-ink underline-offset-4 hover:underline sm:text-[0.9375rem]"
                    >
                      {GITHUB_DISPLAY}
                    </a>
                  </div>

                  <div className="flex shrink-0 items-center">
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-mist-border bg-mist-bg/70 px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-mist-border-strong hover:bg-white hover:text-ink"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>{copy.contact.githubAction}</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5 text-ink-muted" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-mist-border/90">
        <div className="mx-auto flex max-w-[960px] flex-col gap-4 px-5 py-8 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2.5">
            <div className="flex items-center gap-2.5">
              <FogMark className="h-5 w-5 shrink-0" />
              <span className="font-mono text-ink-secondary">
                {copy.hero.name} · {DOMAIN_DISPLAY}
              </span>
            </div>
            <span
              aria-hidden="true"
              className="hidden text-mist-border-strong sm:inline"
            >
              |
            </span>
            <span>{copy.footer.note}</span>
          </div>

          <div className="flex items-center gap-4 font-mono">
            <a
              href={CONTACT_EMAIL_HREF}
              className="text-ink-muted transition-colors hover:text-ink"
            >
              {CONTACT_EMAIL}
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted transition-colors hover:text-ink"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
