/** Directory copies created at build time so GitHub Pages can serve each URL. */
export const STATIC_ROUTE_DIRS = [
  'flashcards',
  'about',
  'contact',
  'privacy',
  'terms',
  'hiragana-chart',
  'katakana-chart',
  'learn-kana',
];

export const SITE_PAGES = {
  home: { path: '/', label: 'Home', title: 'Mojigana' },
  flashcards: {
    path: '/flashcards',
    label: 'Free web flashcards',
    title: 'Mojigana',
  },
  hiraganaChart: {
    path: '/hiragana-chart',
    label: 'Hiragana chart',
    title: 'Hiragana chart',
  },
  katakanaChart: {
    path: '/katakana-chart',
    label: 'Katakana chart',
    title: 'Katakana chart',
  },
  learnKana: {
    path: '/learn-kana',
    label: 'Learn kana',
    title: 'Learn hiragana & katakana',
  },
  about: { path: '/about', label: 'About', title: 'About MojiGana' },
  contact: { path: '/contact', label: 'Contact', title: 'Contact' },
  privacy: { path: '/privacy', label: 'Privacy', title: 'Privacy policy' },
  terms: { path: '/terms', label: 'Terms', title: 'Terms of service' },
};

const INFO_KEYS = {
  about: SITE_PAGES.about.path,
  contact: SITE_PAGES.contact.path,
  privacy: SITE_PAGES.privacy.path,
  terms: SITE_PAGES.terms.path,
};

export function pathForInfoKey(key) {
  return INFO_KEYS[key] || SITE_PAGES.home.path;
}

/**
 * Page path without a trailing slash.
 * Strips /mojigana-web when that prefix is present so project-pages builds
 * and mojigana.com (served at the domain root) both resolve the same pages.
 */
export function pagePath(pathname = '/') {
  let path = pathname || '/';
  const bases = ['/mojigana-web'];
  const rawBase = import.meta.env?.BASE_URL || '/';
  const viteBase = String(rawBase).replace(/\/$/, '');
  if (viteBase && viteBase !== '/') bases.unshift(viteBase);

  for (const prefix of bases) {
    if (path === prefix || path.startsWith(`${prefix}/`)) {
      path = path.slice(prefix.length) || '/';
      break;
    }
  }

  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  if (!path.startsWith('/')) path = `/${path}`;
  return path || '/';
}

export function titleForPath(path) {
  if (path === '/') return 'Mojigana | Learn Hiragana & Katakana';
  if (path === '/flashcards') return 'Mojigana | Free Hiragana & Katakana Flashcards';
  if (path === '/hiragana-chart') return 'Mojigana | Hiragana Chart (Romaji)';
  if (path === '/katakana-chart') return 'Mojigana | Katakana Chart (Romaji)';
  if (path === '/learn-kana') return 'Mojigana | Learn Hiragana & Katakana';
  if (path === '/about') return 'Mojigana | About';
  if (path === '/contact') return 'Mojigana | Contact';
  if (path === '/privacy') return 'Mojigana | Privacy';
  if (path === '/terms') return 'Mojigana | Terms';
  return 'Mojigana';
}

export function descriptionForPath(path) {
  if (path === '/') {
    return 'Mojigana: Hiragana & Katakana is an Android app with a guided course, flashcards, and a rhythm game. Free browser flashcards are also available.';
  }
  if (path === '/flashcards') {
    return 'Practice free hiragana, katakana, and Japanese number flashcards. Choose your characters, then answer by typing or multiple choice.';
  }
  if (path === '/hiragana-chart') {
    return 'Free hiragana chart with every basic syllable, dakuten, and yōon combination. Each character is shown with its usual romaji reading.';
  }
  if (path === '/katakana-chart') {
    return 'Free katakana chart with every basic syllable, dakuten, and yōon combination. Each character is shown with its usual romaji reading.';
  }
  if (path === '/learn-kana') {
    return 'How to learn hiragana and katakana: study order, romaji tips, charts, and free flashcards. Mojigana also offers a guided Android app on Google Play.';
  }
  if (path === '/about') {
    return 'About MojiGana, free hiragana and katakana flashcards on the web and an Android app on Google Play.';
  }
  if (path === '/contact') return 'Contact MojiGana.';
  if (path === '/privacy') {
    return 'How MojiGana handles information on the website and in the iOS and Android apps.';
  }
  if (path === '/terms') {
    return 'Terms of service for the MojiGana website and the MojiGana iOS and Android apps.';
  }
  return 'Free hiragana and katakana flashcards from MojiGana.';
}
