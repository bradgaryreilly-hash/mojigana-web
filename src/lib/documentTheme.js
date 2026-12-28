const DARK_BG = '#070b09';
const LIGHT_BG = '#f4f7f5';

export function applyDocumentTheme(isDark) {
  if (typeof document === 'undefined') return;
  const theme = isDark ? 'dark' : 'light';
  const bg = isDark ? DARK_BG : LIGHT_BG;
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.backgroundColor = bg;
  document.body.style.backgroundColor = bg;
  const themeColor = document.querySelector('meta[name="theme-color"]:not([media])');
  if (themeColor) themeColor.setAttribute('content', bg);
}
