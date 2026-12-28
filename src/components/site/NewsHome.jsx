import { Play } from 'lucide-react';
import { NEWS_POSTS } from '../../data/news';
import { ANDROID_APP } from '../../data/androidApp';
import { labelForHref } from '../../lib/linkLabels';
import PlayStoreLink from './PlayStoreLink';

const TOKEN =
  /(https?:\/\/[^\s]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;

function paragraphWithLinks(text, isDark) {
  const linkClass = `underline underline-offset-2 ${
    isDark ? 'text-[#2DD4BF]' : 'text-[#06948E]'
  }`;
  const nodes = [];
  let last = 0;
  let index = 0;
  for (const match of text.matchAll(TOKEN)) {
    const start = match.index ?? 0;
    if (start > last) nodes.push(text.slice(last, start));
    const raw = match[0];
    const token = raw.replace(/[.,;:)]+$/, '') || raw;
    const trailing = raw.slice(token.length);
    const isEmail = token.includes('@') && !token.startsWith('http');
    nodes.push(
      <a
        key={`${token}-${index}`}
        href={isEmail ? `mailto:${token}` : token}
        className={linkClass}
        {...(isEmail ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
      >
        {isEmail ? token : labelForHref(token)}
      </a>,
    );
    if (trailing) nodes.push(trailing);
    last = start + raw.length;
    index += 1;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

const FEATURES = [
  {
    title: 'Guided course',
    body: 'Start with hiragana or katakana, learn characters step by step, review as you go, then continue when you are ready.',
  },
  {
    title: 'Flashcards',
    body: 'Study hiragana, katakana, or numbers. Pick the characters you want, then answer with multiple choice or by typing romaji. Quiz kana to romaji, or romaji to kana.',
  },
  {
    title: 'Rhythm game',
    body: 'Kana fall on the beat of original songs. Tap the matching romaji as each kana reaches the hit line, choose the rows you want to practice, and calibrate timing for your speaker or headphones.',
  },
];

const NewsHome = ({ isDark }) => (
  <div className="px-5 sm:px-8 pb-16">
    <div className="pt-8 pb-10 text-center">
      <h1
        className={`text-lg font-medium ${
          isDark ? 'text-slate-400' : 'text-slate-500'
        }`}
      >
        Free hiragana and katakana flashcards
      </h1>
      <p
        className={`mx-auto mt-4 max-w-md text-[15px] leading-relaxed ${
          isDark ? 'text-slate-300' : 'text-slate-600'
        }`}
      >
        Practice hiragana flashcards, katakana flashcards, and Japanese numbers
        for free. Choose the characters you want, then type the answer or pick
        it from multiple choice. Questions can go from kana to romaji, or from
        romaji to kana.
      </p>
      <a
        href="/flashcards"
        className={`mt-8 inline-flex items-center justify-center gap-3 rounded-full px-8 py-4 font-black text-lg uppercase tracking-wider shadow-xl transition-all active:scale-95 ${
          isDark
            ? 'bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-900 shadow-emerald-500/20'
            : 'bg-gradient-to-r from-cyan-600 to-emerald-600 text-white shadow-cyan-600/30'
        }`}
      >
        <Play size={22} fill="currentColor" /> Practice flashcards
      </a>
      <div className="mt-5 flex justify-center">
        <PlayStoreLink />
      </div>
    </div>

    <section
      aria-labelledby="android-app-heading"
      className={`mb-10 rounded-3xl border px-5 py-5 ${
        isDark ? 'bg-slate-900/50 border-slate-700' : 'bg-white/80 border-slate-200'
      }`}
    >
      <p
        className={`text-[11px] font-bold uppercase tracking-wide ${
          isDark ? 'text-[#2DD4BF]' : 'text-[#06948E]'
        }`}
      >
        Android app
      </p>
      <h2
        id="android-app-heading"
        className={`mt-2 text-xl font-black tracking-tight ${
          isDark ? 'text-slate-100' : 'text-slate-800'
        }`}
      >
        {ANDROID_APP.name}
      </h2>
      <p
        className={`mt-3 text-[15px] leading-relaxed ${
          isDark ? 'text-slate-300' : 'text-slate-600'
        }`}
      >
        {ANDROID_APP.shortDescription} The app is on Google Play in the{' '}
        {ANDROID_APP.category} category, rated {ANDROID_APP.contentRating}, and
        contains ads.
      </p>
      <div className="mt-4 space-y-4">
        {FEATURES.map((feature) => (
          <div key={feature.title}>
            <h3
              className={`text-sm font-black tracking-tight ${
                isDark ? 'text-slate-100' : 'text-slate-800'
              }`}
            >
              {feature.title}
            </h3>
            <p
              className={`mt-1 text-[15px] leading-relaxed ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {feature.body}
            </p>
          </div>
        ))}
      </div>
      <p
        className={`mt-4 text-[15px] leading-relaxed ${
          isDark ? 'text-slate-300' : 'text-slate-600'
        }`}
      >
        Some rhythm songs can be unlocked by watching an ad. The rhythm game
        contains flashing lights and fast colour changes. Please review the
        photosensitive epilepsy notice in the app before playing.
      </p>
      <p
        className={`mt-3 text-[15px] leading-relaxed ${
          isDark ? 'text-slate-300' : 'text-slate-600'
        }`}
      >
        Questions or bugs:{' '}
        <a
          href={`mailto:${ANDROID_APP.supportEmail}`}
          className={`underline underline-offset-2 ${
            isDark ? 'text-[#2DD4BF]' : 'text-[#06948E]'
          }`}
        >
          {ANDROID_APP.supportEmail}
        </a>
        . Listed on Google Play on {ANDROID_APP.releasedOn}; last updated{' '}
        {ANDROID_APP.updatedOn}.
      </p>
    </section>

    <section aria-labelledby="news-heading">
      <h2
        id="news-heading"
        className={`text-[10px] font-black uppercase tracking-widest ${
          isDark ? 'text-slate-500' : 'text-slate-400'
        }`}
      >
        News
      </h2>
      {NEWS_POSTS.length === 0 ? (
        <p
          className={`mt-4 text-sm ${
            isDark ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          No updates yet.
        </p>
      ) : (
        <div className="mt-4 space-y-4">
          {NEWS_POSTS.map((post) => (
            <article
              key={`${post.date}-${post.title}`}
              className={`rounded-3xl border px-5 py-5 ${
                isDark
                  ? 'bg-slate-900/50 border-slate-700'
                  : 'bg-white/80 border-slate-200'
              }`}
            >
              <p
                className={`text-[11px] font-bold uppercase tracking-wide ${
                  isDark ? 'text-[#2DD4BF]' : 'text-[#06948E]'
                }`}
              >
                {post.date}
              </p>
              <h3
                className={`mt-2 text-xl font-black tracking-tight ${
                  isDark ? 'text-slate-100' : 'text-slate-800'
                }`}
              >
                {post.title}
              </h3>
              <div className="mt-3 space-y-3">
                {post.paragraphs.map((text) => (
                  <p
                    key={text}
                    className={`text-[15px] leading-relaxed ${
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {paragraphWithLinks(text, isDark)}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  </div>
);

export default NewsHome;
