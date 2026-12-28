import { useEffect } from 'react';
import App from './App';
import SiteChrome from './components/site/SiteChrome';
import LandingHome from './components/site/LandingHome';
import InfoPage from './components/site/InfoPage';
import { useSiteTheme } from './hooks/useSiteTheme';
import KanaChartPage from './components/site/KanaChartPage';
import LearnKanaGuide from './components/site/LearnKanaGuide';
import { jsonLdGraphForPath, SITE_ORIGIN } from './lib/siteSeo';
import { descriptionForPath, pagePath, titleForPath } from './lib/sitePaths';

const INFO_PAGE_KEYS = {
  '/about': 'about',
  '/contact': 'contact',
  '/privacy': 'privacy',
  '/terms': 'terms',
};

const MissingPage = ({ isDark }) => (
  <div className="mx-auto max-w-3xl px-5 pb-16 pt-16 text-center sm:px-8">
    <h1
      className={`text-3xl font-black tracking-tight ${
        isDark ? 'text-white' : 'text-slate-900'
      }`}
    >
      Page not found
    </h1>
    <p
      className={`mt-3 text-[15px] ${
        isDark ? 'text-emerald-100/70' : 'text-slate-500'
      }`}
    >
      That address is not part of MojiGana.
    </p>
    <a
      href="/"
      className="mt-8 inline-flex rounded-full bg-[#7cff6b] px-6 py-3 font-black uppercase tracking-wider text-[#07110a]"
    >
      Back home
    </a>
  </div>
);

function setMeta(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

const Root = () => {
  const path = pagePath(
    typeof window === 'undefined' ? '/' : window.location.pathname,
  );
  const { isDark, toggleTheme } = useSiteTheme();

  useEffect(() => {
    const title = titleForPath(path);
    const description = descriptionForPath(path);
    document.title = title;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
    const canonicalPath = path === '/' ? '/' : path;
    setMeta('link[rel="canonical"]', 'href', `${SITE_ORIGIN}${canonicalPath}`);
    setMeta('meta[property="og:url"]', 'content', `${SITE_ORIGIN}${canonicalPath}`);
    const ld = document.getElementById('mojigana-jsonld');
    if (ld) {
      ld.textContent = JSON.stringify(jsonLdGraphForPath(path));
    }
  }, [path]);

  useEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.replace(/^#/, '');
      if (!id) return;
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ block: 'start' });
    };
    scrollToHash();
    const timer = window.setTimeout(scrollToHash, 50);
    window.addEventListener('hashchange', scrollToHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('hashchange', scrollToHash);
    };
  }, [path]);

  if (path === '/flashcards') return <App />;

  const infoKey = INFO_PAGE_KEYS[path];

  return (
    <SiteChrome path={path} isDark={isDark} toggleTheme={toggleTheme}>
      {path === '/' && <LandingHome isDark={isDark} />}
      {path === '/hiragana-chart' && (
        <KanaChartPage script="hiragana" isDark={isDark} />
      )}
      {path === '/katakana-chart' && (
        <KanaChartPage script="katakana" isDark={isDark} />
      )}
      {path === '/learn-kana' && <LearnKanaGuide isDark={isDark} />}
      {infoKey && <InfoPage pageKey={infoKey} isDark={isDark} />}
      {path !== '/' &&
        !infoKey &&
        path !== '/hiragana-chart' &&
        path !== '/katakana-chart' &&
        path !== '/learn-kana' && <MissingPage isDark={isDark} />}
    </SiteChrome>
  );
};

export default Root;
