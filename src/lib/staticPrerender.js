/**
 * Semantic HTML snapshots injected into #root at build time for crawlers
 * and no-JS fallback. React replaces this markup when the bundle runs.
 */
import { ANDROID_APP } from '../data/androidApp';
import {
  BASIC_GRID,
  COMBO_GRID,
  DAKUON_GRID,
  TEXT_INPUT_NOTES,
} from '../data/kanaData';
import { SITE_INFO_PAGES } from '../data/siteInfoContent';
import { descriptionForPath, titleForPath } from './sitePaths';
import { kanaForKey, romajiForKey } from './kanaDisplay';

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function prerenderShell(title, innerHtml) {
  return `<article class="mojigana-prerender" style="max-width:48rem;margin:0 auto;padding:1.25rem 1rem 2rem;font-family:system-ui,sans-serif;line-height:1.5;color:#e2e8f0;background:#070b09;min-height:100vh;box-sizing:border-box">
<h1 style="font-size:1.5rem;font-weight:800;margin:0 0 0.75rem">${esc(title)}</h1>
${innerHtml}
<p style="margin-top:1.5rem;font-size:0.8rem;opacity:0.75"><a href="/" style="color:#7cff6b">Mojigana home</a> · <a href="/flashcards" style="color:#7cff6b">Free flashcards</a></p>
</article>`;
}

function chartTableHtml(script, grid, sectionTitle) {
  const rows = grid
    .map((row) => {
      const cells = row
        .map((key) => {
          if (!key) return '<td></td>';
          const kana = kanaForKey(key, script);
          const romaji = romajiForKey(key);
          return `<td style="border:1px solid #334155;padding:0.35rem 0.5rem;text-align:center;vertical-align:middle"><span style="font-size:1.25rem">${esc(kana)}</span><br /><span style="font-size:0.7rem;opacity:0.85">${esc(romaji)}</span></td>`;
        })
        .join('');
      return `<tr>${cells}</tr>`;
    })
    .join('');
  return `<h2 style="font-size:1.1rem;font-weight:700;margin:1.25rem 0 0.5rem">${esc(sectionTitle)}</h2>
<table style="border-collapse:collapse;width:100%;max-width:28rem;font-size:0.85rem">${rows}</table>`;
}

function chartPageHtml(script) {
  const scriptLabel = script === 'katakana' ? 'Katakana' : 'Hiragana';
  const intro =
    script === 'katakana'
      ? 'Katakana (カタカナ) is used for loanwords, names, and emphasis. Each cell shows the character and its usual romaji reading.'
      : 'Hiragana (ひらがな) is the first Japanese script most learners study. Each cell shows the character and its usual romaji reading.';
  const body = `<p style="margin:0 0 0.5rem;opacity:0.92">${esc(intro)}</p>
<p style="margin:0 0 0.75rem;opacity:0.92">Practice these characters with <a href="/flashcards" style="color:#7cff6b">free browser flashcards</a> or the <a href="https://play.google.com/store/apps/details?id=com.mojigana&amp;hl=en" style="color:#7cff6b">Mojigana Android app</a>.</p>
${chartTableHtml(script, BASIC_GRID, 'Basic syllables')}
${chartTableHtml(script, DAKUON_GRID, 'Voiced and semi-voiced (dakuten · handakuten)')}
${chartTableHtml(script, COMBO_GRID, 'Combined syllables (yōon)')}
<h2 style="font-size:1.1rem;font-weight:700;margin:1.25rem 0 0.5rem">Typing notes</h2>
<ul style="margin:0;padding-left:1.25rem;font-size:0.85rem;opacity:0.92">
${TEXT_INPUT_NOTES.map(
  (n) =>
    `<li>${esc(script === 'katakana' ? n.k : n.h)} — ${esc(n.reading)} (keyboard: ${esc(n.keyboard)})</li>`,
).join('\n')}
</ul>`;
  return prerenderShell(`${scriptLabel} chart`, body);
}

function learnGuideHtml() {
  const body = `<p style="margin:0 0 0.75rem;opacity:0.92">Hiragana and katakana are the two phonetic scripts used in modern Japanese. Together they are often called <em>kana</em>. You do not need to memorize thousands of symbols at once: both sets use the same sounds, arranged in a predictable table.</p>
<h2 style="font-size:1.1rem;font-weight:700;margin:1rem 0 0.5rem">Suggested order</h2>
<ol style="margin:0;padding-left:1.25rem;opacity:0.92">
<li>Learn <strong>hiragana</strong> first — it appears in native words and grammar. Use the <a href="/hiragana-chart" style="color:#7cff6b">hiragana chart</a>.</li>
<li>Then learn <strong>katakana</strong> for loanwords and names. Use the <a href="/katakana-chart" style="color:#7cff6b">katakana chart</a>.</li>
<li>Practice daily with a few rows at a time. <a href="/flashcards" style="color:#7cff6b">Browser flashcards</a> let you pick exactly which characters to quiz.</li>
<li>For a structured path, try ${esc(ANDROID_APP.name)} on Google Play — it includes a guided course, flashcards, and a rhythm game.</li>
</ol>
<h2 style="font-size:1.1rem;font-weight:700;margin:1rem 0 0.5rem">Romaji</h2>
<p style="margin:0;opacity:0.92">Romaji is the Roman-letter spelling of kana sounds (for example あ → a, し → shi). MojiGana flashcards accept common alternate spellings such as <em>si</em> for し and <em>tu</em> for つ when typing answers.</p>`;
  return prerenderShell('Learn hiragana and katakana', body);
}

function homeHtml() {
  const body = `<p style="margin:0 0 0.75rem;opacity:0.92">${esc(descriptionForPath('/'))}</p>
<p style="margin:0 0 0.75rem;opacity:0.92"><strong>Free web flashcards:</strong> <a href="/flashcards" style="color:#7cff6b">Practice hiragana and katakana online</a> in your browser—no install.</p>
<h2 style="font-size:1.1rem;font-weight:700;margin:1rem 0 0.5rem">Learn hiragana and katakana</h2>
<ul style="margin:0;padding-left:1.25rem;opacity:0.92">
<li><a href="/flashcards" style="color:#7cff6b">Free web flashcards</a></li>
<li><a href="/hiragana-chart" style="color:#7cff6b">Hiragana chart</a></li>
<li><a href="/katakana-chart" style="color:#7cff6b">Katakana chart</a></li>
<li><a href="/learn-kana" style="color:#7cff6b">Beginner guide to kana</a></li>
</ul>
<p style="margin:1rem 0 0;opacity:0.92">${esc(ANDROID_APP.name)} on Google Play.</p>`;
  return prerenderShell(titleForPath('/'), body);
}

function flashcardsHtml() {
  const body = `<p style="margin:0;opacity:0.92">${esc(descriptionForPath('/flashcards'))}</p>
<p style="margin:0.75rem 0 0;opacity:0.92">Open the flashcard picker to choose hiragana, katakana, or Japanese numbers, then quiz by typing romaji or multiple choice.</p>`;
  return prerenderShell(titleForPath('/flashcards'), body);
}

function infoPageHtml(key) {
  const page = SITE_INFO_PAGES[key];
  if (!page) return prerenderShell('Mojigana', '<p>Page not found.</p>');
  const blocks = (page.intro || page.paragraphs || [])
    .slice(0, 4)
    .map((p) => `<p style="margin:0 0 0.75rem;opacity:0.92">${esc(p)}</p>`)
    .join('');
  return prerenderShell(page.title, blocks || `<p style="opacity:0.92">${esc(descriptionForPath(`/${key}`))}</p>`);
}

export function staticRootHtml(path) {
  if (path === '/') return homeHtml();
  if (path === '/flashcards') return flashcardsHtml();
  if (path === '/hiragana-chart') return chartPageHtml('hiragana');
  if (path === '/katakana-chart') return chartPageHtml('katakana');
  if (path === '/learn-kana') return learnGuideHtml();
  if (path === '/about') return infoPageHtml('about');
  if (path === '/contact') return infoPageHtml('contact');
  if (path === '/privacy') return infoPageHtml('privacy');
  if (path === '/terms') return infoPageHtml('terms');
  return prerenderShell(
    'Mojigana',
    `<p style="opacity:0.92">${esc(descriptionForPath(path))}</p>`,
  );
}