import { useEffect, useState } from 'react';
import { loadPersistedState, persistTheme } from '../lib/persistedState';
import { applyDocumentTheme } from '../lib/documentTheme';

export function useSiteTheme() {
  const [theme, setTheme] = useState(
    () => loadPersistedState()?.theme ?? 'dark',
  );
  const isDark = theme === 'dark';

  useEffect(() => {
    applyDocumentTheme(isDark);
  }, [isDark]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      persistTheme(next);
      return next;
    });
  };

  return { isDark, toggleTheme };
}
