import { NEWS_POSTS } from '../../data/news';
import { ANDROID_APP } from '../../data/androidApp';
import { labelForHref } from '../../lib/linkLabels';
import PlayStoreLink from './PlayStoreLink';
import PhoneShot from './PhoneShot';
import RhythmVideo from './RhythmVideo';

const TOKEN =
  /(https?:\/\/[^\s]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;

function paragraphWithLinks(text, isDark) {
  const linkClass = `underline underline-offset-2 ${
    isDark ? 'text-[#7cff6b]' : 'text-[#0f8a32]'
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

const COURSE_STEPS = [
  'Start with hiragana or katakana',
  'Learn characters in a step-by-step course',
  'Review as you go, then continue when you are ready',
];

const LandingHome = ({ isDark }) => {
  const heading = isDark ? 'text-white' : 'text-slate-900';
  const body = isDark ? 'text-emerald-50/80' : 'text-slate-600';
  const muted = isDark ? 'text-emerald-100/60' : 'text-slate-500';
  const accent = isDark ? 'text-[#7cff6b]' : 'text-[#0f8a32]';
  const card = isDark
    ? 'border-white/10 bg-white/[0.03]'
    : 'border-slate-200 bg-white';
  const secondaryBtn = isDark
    ? 'border-white/15 text-emerald-50 hover:border-[#7cff6b]/50'
    : 'border-slate-300 text-slate-800 hover:border-[#0f8a32]/50';

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="hero-accent" aria-hidden="true" />
        <div className="hero-accent-fade" aria-hidden="true" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-4 pb-10 pt-10 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 lg:pb-12 lg:pt-14">
          <div>
            <img
              src="/brand/mojigana-logo.webp"
              alt="Mojigana neon logo"
              width="512"
              height="512"
              className="h-20 w-20 rounded-2xl object-cover shadow-[0_0_24px_rgba(57,255,20,0.18)] sm:h-24 sm:w-24"
            />
            <p className={`mt-5 text-xs font-black uppercase tracking-[0.22em] ${accent}`}>
              Android app
            </p>
            <h1
              className={`mt-4 max-w-xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl ${heading}`}
            >
              Learn hiragana and katakana
            </h1>
            <p className={`mt-5 max-w-xl text-base leading-relaxed sm:text-lg ${body}`}>
              {ANDROID_APP.name} teaches the two basic Japanese scripts with a
              guided course, flashcards, and a rhythm game.
            </p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <PlayStoreLink className="-ml-1" imgClassName="h-14 w-auto sm:h-16" />
              <a
                href="/flashcards"
                className={`inline-flex items-center justify-center rounded-full border px-5 py-3 text-sm font-black uppercase tracking-wider transition-colors ${secondaryBtn}`}
              >
                Try browser flashcards
              </a>
            </div>
            <p className={`mt-4 text-sm ${muted}`}>
              Free to download. The Android app contains ads.
            </p>
          </div>

          <div className="flex items-end justify-center gap-3 sm:gap-4">
            <PhoneShot
              src="/screens/screenshot-character-selection.webp"
              alt="Mojigana flashcard character selection screen"
              width="720"
              height="1447"
              className="hidden w-[30%] max-w-[200px] translate-y-6 sm:block"
              priority
            />
            <PhoneShot
              src="/screens/screenshot-flashcards.webp"
              alt="Mojigana flashcard quiz showing the hiragana お"
              width="720"
              height="1280"
              className="w-[46%] max-w-[220px] sm:w-[34%] sm:max-w-[230px]"
              priority
            />
            <PhoneShot
              src="/screens/screenshot-rhythm-hiragana.webp"
              alt="Mojigana rhythm game with hiragana falling on the beat"
              width="720"
              height="1443"
              className="w-[46%] max-w-[220px] sm:w-[30%] sm:max-w-[200px] sm:translate-y-6"
              priority
            />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="learn-kana-heading"
        className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-6"
      >
        <div className={`rounded-3xl border px-5 py-6 sm:px-8 sm:py-8 ${card}`}>
          <p className={`text-xs font-black uppercase tracking-[0.22em] ${accent}`}>
            Learn kana
          </p>
          <h2
            id="learn-kana-heading"
            className={`mt-3 text-2xl font-black tracking-tight sm:text-3xl ${heading}`}
          >
            Charts and a short guide
          </h2>
          <p className={`mt-3 max-w-2xl text-base leading-relaxed ${body}`}>
            Reference every hiragana and katakana syllable with romaji, then
            practice with free browser flashcards or the Android app.
          </p>
          <ul className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-3">
            {[
              { href: '/hiragana-chart', label: 'Hiragana chart' },
              { href: '/katakana-chart', label: 'Katakana chart' },
              { href: '/learn-kana', label: 'Beginner guide' },
              { href: '/flashcards', label: 'Free flashcards' },
            ].map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`inline-flex rounded-full border px-4 py-2.5 text-sm font-bold transition-colors ${secondaryBtn}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="features"
        aria-labelledby="features-heading"
        className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-6 sm:px-6 sm:py-8"
      >
        <h2 id="features-heading" className="sr-only">
          App features
        </h2>

        <article className="grid items-center gap-8 py-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className={`text-xs font-black uppercase tracking-[0.22em] ${accent}`}>
              Guided course
            </p>
            <h3 className={`mt-3 text-3xl font-black tracking-tight ${heading}`}>
              Follow a step-by-step course
            </h3>
            <p className={`mt-4 text-base leading-relaxed ${body}`}>
              Start with hiragana or katakana, learn characters step by step,
              review as you go, then continue when you are ready.
            </p>
          </div>
          <ol className="space-y-3">
            {COURSE_STEPS.map((step, index) => (
              <li
                key={step}
                className={`rounded-3xl border px-5 py-4 ${card}`}
              >
                <p className={`text-xs font-black uppercase tracking-wider ${accent}`}>
                  Step {index + 1}
                </p>
                <h4 className={`mt-1 text-lg font-black ${heading}`}>{step}</h4>
              </li>
            ))}
          </ol>
        </article>

        <article className="grid items-center gap-8 py-10 lg:grid-cols-2 lg:gap-14">
          <div className="order-2 flex items-end justify-center gap-3 lg:order-1">
            <PhoneShot
              src="/screens/screenshot-character-selection.webp"
              alt="Choosing hiragana characters before a flashcard quiz"
              width="720"
              height="1447"
              className="w-[46%] max-w-[220px]"
            />
            <PhoneShot
              src="/screens/screenshot-flashcards-typing.webp"
              alt="Typing the romaji answer for a hiragana flashcard"
              width="720"
              height="1280"
              className="w-[46%] max-w-[220px]"
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className={`text-xs font-black uppercase tracking-[0.22em] ${accent}`}>
              Flashcards
            </p>
            <h3 className={`mt-3 text-3xl font-black tracking-tight ${heading}`}>
              Quiz the characters you choose
            </h3>
            <p className={`mt-4 text-base leading-relaxed ${body}`}>
              Study hiragana, katakana, or numbers. Pick the characters you
              want, then answer with multiple choice or by typing romaji. Quiz
              kana to romaji, or romaji to kana.
            </p>
          </div>
        </article>

        <article className="grid items-center gap-8 py-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className={`text-xs font-black uppercase tracking-[0.22em] ${accent}`}>
              Rhythm game
            </p>
            <h3 className={`mt-3 text-3xl font-black tracking-tight ${heading}`}>
              Practice kana on the beat
            </h3>
            <p className={`mt-4 text-base leading-relaxed ${body}`}>
              Kana fall on the beat of original songs. Tap the matching romaji
              as each kana reaches the hit line, choose the rows you want to
              practice, and calibrate timing for your speaker or headphones.
            </p>
            <p className={`mt-4 text-sm leading-relaxed ${body}`}>
              The rhythm game contains flashing lights and fast colour changes.
              Please review the photosensitive epilepsy notice in the app before
              playing.
            </p>
          </div>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-end sm:justify-center">
            <RhythmVideo isDark={isDark} />
            <PhoneShot
              src="/screens/screenshot-rhythm-katakana.webp"
              alt="Mojigana rhythm game with katakana falling on the beat"
              width="720"
              height="1280"
              className="hidden w-[180px] sm:block"
            />
          </div>
        </article>
      </section>

      <section
        aria-labelledby="browser-flashcards-heading"
        className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6"
      >
        <div className={`rounded-[2rem] border px-6 py-8 sm:px-10 ${card}`}>
          <p className={`text-xs font-black uppercase tracking-[0.22em] ${accent}`}>
            No install needed
          </p>
          <h2
            id="browser-flashcards-heading"
            className={`mt-3 text-3xl font-black tracking-tight ${heading}`}
          >
            Try free flashcards in your browser
          </h2>
          <p className={`mt-4 max-w-2xl text-base leading-relaxed ${body}`}>
            Practice hiragana, katakana, and Japanese numbers on this website.
            Choose the characters you want, then type the answer or pick it from
            multiple choice. Questions can go from kana to romaji, or from
            romaji to kana.
          </p>
          <a
            href="/flashcards"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-[#7cff6b] px-6 py-3 text-sm font-black uppercase tracking-wider text-[#07110a] shadow-lg shadow-emerald-500/10 transition-transform active:scale-95"
          >
            Practice flashcards
          </a>
        </div>
      </section>

      <section
        aria-labelledby="app-details-heading"
        className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6"
      >
        <h2
          id="app-details-heading"
          className={`text-2xl font-black tracking-tight ${heading}`}
        >
          App details
        </h2>
        <div className={`mt-5 rounded-[2rem] border px-6 py-6 ${card}`}>
          <p className={`text-base leading-relaxed ${body}`}>
            {ANDROID_APP.shortDescription} The app is on Google Play in the{' '}
            {ANDROID_APP.category} category, rated {ANDROID_APP.contentRating},
            and contains ads.
          </p>
          <p className={`mt-3 text-base leading-relaxed ${body}`}>
            Some rhythm songs can be unlocked by watching an ad. The rhythm game
            contains flashing lights and fast colour changes. Please review the
            photosensitive epilepsy notice in the app before playing.
          </p>
          <p className={`mt-3 text-base leading-relaxed ${body}`}>
            Questions or bugs:{' '}
            <a
              href={`mailto:${ANDROID_APP.supportEmail}`}
              className={`underline underline-offset-2 ${accent}`}
            >
              {ANDROID_APP.supportEmail}
            </a>
            . Listed on Google Play on {ANDROID_APP.releasedOn}; last updated{' '}
            {ANDROID_APP.updatedOn}.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="news-heading"
        className="mx-auto w-full max-w-6xl px-4 pb-16 pt-4 sm:px-6"
      >
        <h2
          id="news-heading"
          className={`text-xs font-black uppercase tracking-[0.22em] ${muted}`}
        >
          News
        </h2>
        {NEWS_POSTS.length === 0 ? (
          <p className={`mt-4 text-sm ${muted}`}>No updates yet.</p>
        ) : (
          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            {NEWS_POSTS.map((post) => (
              <article
                key={`${post.date}-${post.title}`}
                className={`rounded-3xl border px-5 py-5 ${card}`}
              >
                <p className={`text-[11px] font-bold uppercase tracking-wide ${accent}`}>
                  {post.date}
                </p>
                <h3 className={`mt-2 text-xl font-black tracking-tight ${heading}`}>
                  {post.title}
                </h3>
                <div className="mt-3 space-y-3">
                  {post.paragraphs.map((text) => (
                    <p key={text} className={`text-[15px] leading-relaxed ${body}`}>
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
};

export default LandingHome;
