import { ANDROID_APP } from '../../data/androidApp';
import PlayStoreLink from './PlayStoreLink';

const LearnKanaGuide = ({ isDark }) => {
  const heading = isDark ? 'text-white' : 'text-slate-900';
  const body = isDark ? 'text-emerald-50/80' : 'text-slate-600';
  const card = isDark
    ? 'border-white/10 bg-white/[0.03]'
    : 'border-slate-200 bg-white';
  const link = isDark ? 'text-[#7cff6b]' : 'text-[#0f8a32]';

  return (
    <article className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6">
      <p
        className={`text-xs font-black uppercase tracking-[0.2em] ${
          isDark ? 'text-[#7cff6b]' : 'text-[#0f8a32]'
        }`}
      >
        Getting started
      </p>
      <h1 className={`mt-3 text-3xl font-black tracking-tight sm:text-4xl ${heading}`}>
        Learn hiragana and katakana
      </h1>
      <p className={`mt-4 text-base leading-relaxed ${body}`}>
        Hiragana and katakana are the two phonetic scripts in modern Japanese.
        Together they are called <em>kana</em>. Each symbol represents a syllable
        sound, not a single letter like in English.
      </p>

      <section className={`mt-8 rounded-2xl border p-5 ${card}`}>
        <h2 className={`text-lg font-black ${heading}`}>Suggested study order</h2>
        <ol className={`mt-4 list-decimal space-y-3 pl-5 text-[15px] leading-relaxed ${body}`}>
          <li>
            Start with{' '}
            <strong className={heading}>hiragana</strong> — it appears in native
            Japanese words and grammar. Open the{' '}
            <a href="/hiragana-chart" className={`font-bold underline underline-offset-2 ${link}`}>
              hiragana chart
            </a>{' '}
            when you need a reference.
          </li>
          <li>
            Learn <strong className={heading}>katakana</strong> next for
            loanwords and foreign names. Use the{' '}
            <a href="/katakana-chart" className={`font-bold underline underline-offset-2 ${link}`}>
              katakana chart
            </a>
            .
          </li>
          <li>
            Practice a few rows at a time.{' '}
            <a href="/flashcards" className={`font-bold underline underline-offset-2 ${link}`}>
              Free browser flashcards
            </a>{' '}
            let you choose exactly which characters to quiz, with typing or
            multiple choice.
          </li>
          <li>
            For a guided path, try {ANDROID_APP.name} on Google Play — it adds a
            step-by-step course, flashcards, and a rhythm game.
          </li>
        </ol>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href="/flashcards"
            className="inline-flex rounded-full bg-[#7cff6b] px-5 py-3 text-sm font-black uppercase tracking-wider text-[#07110a]"
          >
            Start flashcards
          </a>
          <PlayStoreLink imgClassName="h-11 w-auto" />
        </div>
      </section>

      <section className="mt-8">
        <h2 className={`text-lg font-black ${heading}`}>Romaji</h2>
        <p className={`mt-3 text-[15px] leading-relaxed ${body}`}>
          Romaji writes kana sounds with Roman letters (for example あ →{' '}
          <em>a</em>, し → <em>shi</em>). It is a useful bridge while you learn
          the scripts. MojiGana accepts common alternate spellings when you type
          answers — for example <em>si</em> for し or <em>tu</em> for つ.
        </p>
      </section>

      <section className="mt-8">
        <h2 className={`text-lg font-black ${heading}`}>Charts</h2>
        <p className={`mt-3 text-[15px] leading-relaxed ${body}`}>
          Keep the full tables nearby while you study:
        </p>
        <ul className={`mt-3 flex flex-wrap gap-3 text-sm font-bold ${link}`}>
          <li>
            <a href="/hiragana-chart" className="underline underline-offset-2">
              Hiragana chart
            </a>
          </li>
          <li>
            <a href="/katakana-chart" className="underline underline-offset-2">
              Katakana chart
            </a>
          </li>
        </ul>
      </section>
    </article>
  );
};

export default LearnKanaGuide;