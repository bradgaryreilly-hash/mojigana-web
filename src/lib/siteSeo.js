import { ANDROID_APP, PLAY_STORE_URL } from '../data/androidApp';
import { descriptionForPath, STATIC_ROUTE_DIRS, titleForPath } from './sitePaths';

export const SITE_ORIGIN = 'https://www.mojigana.com';
export const OG_IMAGE = `${SITE_ORIGIN}/og-image.jpg`;

/** Public indexable paths (home + copied route folders). */
export const PUBLIC_SEO_PATHS = [
  '/',
  ...STATIC_ROUTE_DIRS.map((dir) => `/${dir}`),
];

export function absoluteUrl(path) {
  if (path === '/') return `${SITE_ORIGIN}/`;
  return `${SITE_ORIGIN}${path}`;
}

export function jsonLdGraphForPath(path) {
  const webSite = {
    '@type': 'WebSite',
    '@id': `${SITE_ORIGIN}/#website`,
    name: 'Mojigana',
    url: absoluteUrl('/'),
    description: descriptionForPath('/'),
    inLanguage: 'en',
  };

  const organization = {
    '@type': 'Organization',
    '@id': `${SITE_ORIGIN}/#organization`,
    name: ANDROID_APP.developer,
    url: absoluteUrl('/'),
    email: ANDROID_APP.supportEmail,
  };

  const mobileApp = {
    '@type': 'MobileApplication',
    '@id': `${SITE_ORIGIN}/#android-app`,
    name: ANDROID_APP.name,
    operatingSystem: 'Android',
    applicationCategory: 'EducationalApplication',
    description: ANDROID_APP.shortDescription,
    downloadUrl: PLAY_STORE_URL,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    author: { '@id': `${SITE_ORIGIN}/#organization` },
  };

  const webPage = {
    '@type': 'WebPage',
    '@id': `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name: titleForPath(path),
    description: descriptionForPath(path),
    isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    inLanguage: 'en',
  };

  if (path === '/') {
    webPage.about = { '@id': `${SITE_ORIGIN}/#android-app` };
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [webSite, organization, mobileApp, webPage],
  };
}

export function buildSitemapXml(lastmodIso) {
  const urls = PUBLIC_SEO_PATHS.map((path) => {
    const loc = absoluteUrl(path);
    const priority =
      path === '/'
        ? '1.0'
        : path.includes('chart') || path === '/learn-kana'
          ? '0.85'
          : '0.7';
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmodIso}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function buildRobotsTxt() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`;
}