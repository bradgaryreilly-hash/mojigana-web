import { descriptionForPath, titleForPath } from './sitePaths';
import {
  OG_IMAGE,
  absoluteUrl,
  jsonLdGraphForPath,
} from './siteSeo';
import { staticRootHtml } from './staticPrerender';

function escAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;');
}

function jsonLdScriptTag(path) {
  const json = JSON.stringify(jsonLdGraphForPath(path));
  return `<script type="application/ld+json" id="mojigana-jsonld">${json}</script>`;
}

/**
 * Per-route head + #root snapshot for SEO (used at build time).
 */
export function patchRouteHtml(html, path) {
  const title = titleForPath(path);
  const description = descriptionForPath(path);
  const url = absoluteUrl(path);

  let h = html;
  h = h.replace(/<title>[\s\S]*?<\/title>/, `<title>${escAttr(title)}</title>`);
  h = h.replace(
    /<meta\s+name="description"[^>]*>/i,
    `<meta name="description" content="${escAttr(description)}" />`,
  );
  h = h.replace(/\s*<meta\s+name="keywords"[^>]*>\s*/gi, '\n');
  h = h.replace(
    /<link\s+rel="canonical"[^>]*>/i,
    `<link rel="canonical" href="${escAttr(url)}" />`,
  );
  h = h.replace(
    /<meta\s+property="og:title"[^>]*>/i,
    `<meta property="og:title" content="${escAttr(title)}" />`,
  );
  h = h.replace(
    /<meta\s+property="og:description"[^>]*>/i,
    `<meta property="og:description" content="${escAttr(description)}" />`,
  );
  h = h.replace(
    /<meta\s+property="og:url"[^>]*>/i,
    `<meta property="og:url" content="${escAttr(url)}" />`,
  );
  h = h.replace(
    /<meta\s+name="twitter:title"[^>]*>/i,
    `<meta name="twitter:title" content="${escAttr(title)}" />`,
  );
  h = h.replace(
    /<meta\s+name="twitter:description"[^>]*>/i,
    `<meta name="twitter:description" content="${escAttr(description)}" />`,
  );
  if (!h.includes('property="og:image"')) {
    h = h.replace(
      /<meta\s+property="og:url"[^>]*>/i,
      (tag) =>
        `${tag}\n    <meta property="og:image" content="${OG_IMAGE}" />`,
    );
  }

  const ldTag = jsonLdScriptTag(path);
  if (h.includes('id="mojigana-jsonld"')) {
    h = h.replace(
      /<script type="application\/ld\+json" id="mojigana-jsonld">[\s\S]*?<\/script>/,
      ldTag,
    );
  } else {
    h = h.replace(/<\/head>/i, `    ${ldTag}\n  </head>`);
  }

  const staticBody = staticRootHtml(path);
  h = h.replace(
    /<div id="root">[\s\S]*?<\/div>/,
    `<div id="root">${staticBody}</div>`,
  );

  return h;
}