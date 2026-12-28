import { KANA_DICT } from '../data/kanaData';

/** Romaji label shown on flashcards and charts. */
export function romajiForKey(key) {
  if (!key) return '';
  const entry = KANA_DICT[key];
  if (!entry) return key;
  if (entry.label) return entry.label;
  return key;
}

export function kanaForKey(key, script) {
  const entry = KANA_DICT[key];
  if (!entry) return '';
  return script === 'katakana' ? entry.k : entry.h;
}