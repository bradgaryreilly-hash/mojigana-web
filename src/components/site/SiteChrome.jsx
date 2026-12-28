import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { SITE_PAGES } from '../../lib/sitePaths';
import PlayStoreLink from './PlayStoreLink';

const HEADER_NAV = [
  SITE_PAGES.flashcards,
  { href: '/#features', label: 'Features' },
  SITE_PAGES.about,
  SITE_PAGES.contact,
];

const FOOTER_LEARN = [
  SITE_PAGES.hiraganaChart,
  SITE_PAGES.katakanaChart,
  SITE_PAGES.learnKana,
];

const FOOTER_NAV = [
  SITE_PAGES.home,
  SITE_PAGES.flashcards,
  SITE_PAGES.about,
  SITE_PAGES.contact,
  SITE_PAGES.privacy,
  SITE_PAGES.terms,
];

const SiteChrome = ({ path, isDark, toggleTheme, children }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const id = 'mojigana-sawarabi';
    if (document.getElementById(id)) return;
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Sawarabi+Gothic&display=swap';
    document.head.appendChild(link);
  }, []);

  const shellBg = isDark ? 'bg-[#070b09] text-emerald-50' : 'bg-[#f4f7f5] text-slate-900';
  const headerBg = isDark
    ? 'bg-[#070b09]/88 border-white/10'
    : 'bg-[#f4f7f5]/90 border-slate-200';
  const muted = isDark ? 'text-emerald-100/70' : 'text-slate-600';
  const linkIdle = isDark
    ? 'text-emerald-100/75 hover:text-[#7cff6b]'
    : 'text-slate-600 hover:text-[#0f8a32]';
  const linkActive = isDark ? 'text-[#7cff6b]' : 'text-[#0f8a32]';

  return (
    <div className={`flex min-h-screen w-full flex-col ${shellBg}`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#7cff6b] focus:px-3 focus:py-2 focus:text-[#07110a]"
      >
        Skip to content
      </a>
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-md ${headerBg}`}
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a
            href={SITE_PAGES.home.path}
            aria-label="Mojigana home"
            aria-current={path === SITE_PAGES.home.path ? 'page' : undefined}
            className="flex min-w-0 items-center gap-3 rounded-xl active:scale-95 transition-transform"
          >
            <img
              src="/brand/mojigana-icon.webp"
              alt=""
              width="40"
              height="40"
              className="h-10 w-10 rounded-xl object-cover"
            />
            <span className="hidden text-lg font-black tracking-tight min-[400px]:inline sm:text-xl">
              Mojigana
            </span>
          </a>

          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Primary"
          >
            {HEADER_NAV.map((item) => {
              const href = item.href || item.path;
              const active = item.path ? path === item.path : false;
              const isFlashcards = item.path === SITE_PAGES.flashcards.path;
              return (
                <a
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-full px-3 py-2 text-sm font-bold transition-colors ${
                    isFlashcards
                      ? active
                        ? 'bg-[#7cff6b] text-[#07110a]'
                        : isDark
                          ? 'border border-[#7cff6b]/45 text-[#7cff6b] hover:bg-[#7cff6b]/10'
                          : 'border border-[#0f8a32]/40 text-[#0f8a32] hover:bg-emerald-50'
                      : active
                        ? linkActive
                        : linkIdle
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <a
              href={SITE_PAGES.flashcards.path}
              className={`md:hidden shrink-0 whitespace-nowrap rounded-full px-2.5 py-2 text-[10px] font-black uppercase tracking-wide sm:px-3 sm:text-[11px] ${
                path === SITE_PAGES.flashcards.path
                  ? 'bg-[#7cff6b] text-[#07110a]'
                  : isDark
                    ? 'border border-[#7cff6b]/50 text-[#7cff6b]'
                    : 'border border-[#0f8a32]/45 text-[#0f8a32]'
              }`}
            >
              Free flashcards
            </a>
            <div className="hidden sm:block">
              <PlayStoreLink imgClassName="h-10 w-auto" />
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`rounded-full p-2.5 active:scale-95 transition-all ${
                isDark ? 'text-amber-400' : 'text-slate-800'
              }`}
            >
              {isDark ? <Sun size={22} /> : <Moon size={22} />}
            </button>
            <button
              type="button"
              className="rounded-full p-2.5 md:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav
            id="mobile-nav"
            className={`border-t px-4 py-3 md:hidden ${
              isDark ? 'border-white/10' : 'border-slate-200'
            }`}
            aria-label="Mobile"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1">
              {HEADER_NAV.map((item) => {
                const href = item.href || item.path;
                return (
                  <a
                    key={href}
                    href={href}
                    className={`rounded-xl px-3 py-3 text-sm font-bold ${linkIdle}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                );
              })}
              <div className="px-3 py-2 sm:hidden">
                <PlayStoreLink imgClassName="h-11 w-auto" />
              </div>
            </div>
          </nav>
        )}
      </header>
      <main id="main" className="flex-1">
        {children}
      </main>
      <footer
        className={`border-t ${
          isDark ? 'border-white/10 bg-[#070b09]' : 'border-slate-200 bg-[#f4f7f5]'
        }`}
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-5 px-4 py-8 sm:px-6">
          <PlayStoreLink imgClassName="h-12 w-auto" />
          <nav
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2"
            aria-label="Hiragana chart, katakana chart, and learn kana guides"
          >
            {FOOTER_LEARN.map((item) => {
              const active = path === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  aria-current={active ? 'page' : undefined}
                  className={`text-xs font-bold uppercase tracking-wide ${
                    active ? linkActive : muted
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <nav
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2"
            aria-label="Home, flashcards, about, contact, privacy, and terms"
          >
            {FOOTER_NAV.map((item) => {
              const active = path === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  aria-current={active ? 'page' : undefined}
                  className={`text-xs font-bold uppercase tracking-wide ${
                    active ? linkActive : muted
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </footer>
    </div>
  );
};

export default SiteChrome;
