import {
  BASIC_GRID,
  COMBO_GRID,
  DAKUON_GRID,
  TEXT_INPUT_NOTES,
} from '../../data/kanaData';
import { kanaForKey, romajiForKey } from '../../lib/kanaDisplay';
import PlayStoreLink from './PlayStoreLink';

const KanaCell = ({ kanaKey, script, isDark }) => {
  if (!kanaKey) {
    return <div className="aspect-square w-full" aria-hidden="true" />;
  }
  const kana = kanaForKey(kanaKey, script);
  const romaji = romajiForKey(kanaKey);
  const multi = kana.length > 1;
  return (
    <div
      className={`flex aspect-square w-full flex-col items-center justify-center rounded-xl border p-1 sm:p-1.5 ${
        isDark ? 'border-white/10 bg-white/[0.04]' : 'border-slate-200 bg-white'
      }`}
    >
      <span
        className={`font-medium leading-none ${
          multi ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
        }`}
        style={{ fontFamily: "'Sawarabi Gothic', sans-serif" }}
      >
        {kana}
      </span>
      <span
        className={`mt-1 text-[10px] font-bold uppercase tracking-wide sm:text-[11px] ${
          isDark ? 'text-emerald-100/55' : 'text-slate-500'
        }`}
      >
        {romaji}
      </span>
    </div>
  );
};

const KanaGrid = ({ title, grid, script, isDark }) => (
  <section className="mt-10" aria-labelledby={`${title.replace(/\s+/g, '-')}-heading`}>
    <h2
      id={`${title.replace(/\s+/g, '-')}-heading`}
      className={`text-lg font-black tracking-tight sm:text-xl ${
        isDark ? 'text-white' : 'text-slate-900'
      }`}
    >
      {title}
    </h2>
    <div className="mt-4 grid grid-cols-5 gap-1.5 sm:gap-2">
      {grid.flatMap((row, rowIndex) =>
        row.map((key, colIndex) => (
          <KanaCell
            key={`${rowIndex}-${colIndex}-${key || 'empty'}`}
            kanaKey={key}
            script={script}
            isDark={isDark}
          />
        )),
      )}
    </div>
  </section>
);

const KanaChartPage = ({ script, isDark }) => {
  const isKatakana = script === 'katakana';
  const scriptLabel = isKatakana ? 'Katakana' : 'Hiragana';
  const heading = isDark ? 'text-white' : 'text-slate-900';
  const body = isDark ? 'text-emerald-50/80' : 'text-slate-600';
  const card = isDark
    ? 'border-white/10 bg-white/[0.03]'
    : 'border-slate-200 bg-white';

  return (
    <article className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6">
      <p
        className={`text-xs font-black uppercase tracking-[0.2em] ${
          isDark ? 'text-[#7cff6b]' : 'text-[#0f8a32]'
        }`}
      >
        Reference chart
      </p>
      <h1 className={`mt-3 text-3xl font-black tracking-tight sm:text-4xl ${heading}`}>
        {scriptLabel} chart
      </h1>
      <p className={`mt-4 text-base leading-relaxed ${body}`}>
        {isKatakana
          ? 'Katakana (カタカナ) is used for loanwords, foreign names, and emphasis. The sounds match hiragana — only the shapes differ.'
          : 'Hiragana (ひらがな) is the first script most Japanese learners study. Use this chart to check each syllable and its usual romaji reading.'}
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a
          href="/flashcards"
          className="inline-flex items-center justify-center rounded-full bg-[#7cff6b] px-5 py-3 text-sm font-black uppercase tracking-wider text-[#07110a]"
        >
          Practice flashcards
        </a>
        <PlayStoreLink imgClassName="h-11 w-auto" />
      </div>
      <p className={`mt-3 text-sm ${body}`}>
        Also see the{' '}
        <a
          href={isKatakana ? '/hiragana-chart' : '/katakana-chart'}
          className={`font-bold underline underline-offset-2 ${
            isDark ? 'text-[#7cff6b]' : 'text-[#0f8a32]'
          }`}
        >
          {isKatakana ? 'hiragana' : 'katakana'} chart
        </a>{' '}
        or the{' '}
        <a
          href="/learn-kana"
          className={`font-bold underline underline-offset-2 ${
            isDark ? 'text-[#7cff6b]' : 'text-[#0f8a32]'
          }`}
        >
          beginner guide
        </a>
        .
      </p>

      <KanaGrid
        title="Basic syllables (gojūon)"
        grid={BASIC_GRID}
        script={script}
        isDark={isDark}
      />
      <KanaGrid
        title="Voiced & semi-voiced"
        grid={DAKUON_GRID}
        script={script}
        isDark={isDark}
      />
      <KanaGrid
        title="Combined syllables (yōon)"
        grid={COMBO_GRID}
        script={script}
        isDark={isDark}
      />

      <section
        className={`mt-10 rounded-2xl border p-5 ${card}`}
        aria-labelledby="typing-notes-heading"
      >
        <h2
          id="typing-notes-heading"
          className={`text-lg font-black ${heading}`}
        >
          Typing notes
        </h2>
        <p className={`mt-2 text-sm leading-relaxed ${body}`}>
          When you practice on{' '}
          <a href="/flashcards" className="font-bold underline underline-offset-2">
            flashcards
          </a>
          , typed answers accept common alternate spellings:
        </p>
        <ul className={`mt-3 space-y-2 text-sm ${body}`}>
          {TEXT_INPUT_NOTES.map((note) => (
            <li key={`${note.h}-${note.reading}`}>
              <span
                className="font-medium"
                style={{ fontFamily: "'Sawarabi Gothic', sans-serif" }}
              >
                {isKatakana ? note.k : note.h}
              </span>{' '}
              — {note.reading}{' '}
              <span className={isDark ? 'text-emerald-100/55' : 'text-slate-500'}>
                (keyboard: {note.keyboard})
              </span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
};

export default KanaChartPage;