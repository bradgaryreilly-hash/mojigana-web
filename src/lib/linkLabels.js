import { PLAY_STORE_URL } from '../data/androidApp';

export function labelForHref(href) {
  if (href === PLAY_STORE_URL || href.startsWith('https://play.google.com/store/apps/details?id=com.mojigana')) {
    return 'Google Play';
  }
  return href;
}
