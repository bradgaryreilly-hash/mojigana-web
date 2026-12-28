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
    return <div className="h-12 w-full sm:h-[3.25rem]" aria-hidden="true" />;
  }
  const kana = kanaForKey(kanaKey, script);
  const romaji = romajiForKey(kanaKey);
  const multi = kana.length > 1;
  return (
    <div
      className={`flex h-12 w-full flex-col items-center justify-center rounded-md border px-0.5 sm:h-[3.25rem] ${
        isDark ? 'border-white/10 bg-white/[0.04]' : 'border-slate-200 bg-white'
      }`}
    >
      <span
        className={`font-medium leading-none ${
          multi ? 'text-[15px] sm:text-base' : 'text-lg sm:text-xl'
        }`}
        style={{ fontFamily: "'Sawarabi Gothic', sans-serif" }}
      >
        {kana}
      </span>
      <span
        className={`mt-0.5 text-[10px] font-bold leading-none tracking-wide ${
          isDark ? 'text-emerald-100/55' : 'text-slate-500'
        }`}
      >
        {romaji}
      </span>
    </div>
  );
};

const KanaGrid = ({ title, grid, script, isDark }) => {
  const cols = grid[0]?.length === 3 ? 'grid-cols-3 max-w-[16.5rem]' : 'grid-cols-5 max-w-[22rem]';
  return (
    <section className="mt-6" aria-labelledby={`${title.replace(/\s+/g, '-')}-heading`}>
      <h2
        id={`${title.replace(/\s+/g, '-')}-heading`}
        className={`text-base font-black tracking-tight sm:text-lg ${
          isDark ? 'text-white' : 'text-slate-900'
        }`}
      >
        {title}
      </h2>
      <div className={`mt-2 grid gap-1 ${cols}`}>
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
};

const KanaChartPage = ({ script, isDark }) => {
  const isKatakana = script === 'katakana';
  const scriptLabel = isKatakana ? 'Katakana' : 'Hiragana';
  const heading = isDark ? 'text-white' : 'text-slate-900';
  const body = isDark ? 'text-emerald-50/80' : 'text-slate-600';
  const card = isDark
    ? 'border-white/10 bg-white/[0.03]'
    : 'border-slate-200 bg-white';

  return (
    <article className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6">
      <p
        className={`text-xs font-black uppercase tracking-[0.2em] ${
          isDark ? 'text-[#7cff6b]' : 'text-[#0f8a32]'
        }`}
      >
        Reference chart
      </p>
      <h1 className={`mt-2 text-2xl font-black tracking-tight sm:text-3xl ${heading}`}>
        {scriptLabel} chart
      </h1>
      <p className={`mt-2 text-sm leading-relaxed sm:text-base ${body}`}>
        {isKatakana
          ? 'Katakana (カタカナ) is used for loanwords, foreign names, and emphasis. The sounds match hiragana — only the shapes differ.'
          : 'Hiragana (ひらがな) is the first script most Japanese learners study. Use this chart to check each syllable and its usual romaji reading.'}
      </p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a
          href="/flashcards"
          className="inline-flex w-fit max-w-full self-start items-center justify-center rounded-full bg-[#7cff6b] px-4 py-2.5 text-sm font-black uppercase tracking-wider text-[#07110a]"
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
        className={`mt-8 rounded-2xl border p-5 ${card}`}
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