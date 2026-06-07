import type { Theme } from '../types';
import { getPreferences, setPreferences } from './storage';

export function getTheme(): Theme {
  if (typeof window !== 'undefined') {
    const stored = getPreferences().theme;
    if (stored) return stored;

    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  }
  return 'light';
}

export function setTheme(theme: Theme): void {
  setPreferences({ theme });
  applyTheme(theme);
}

export function applyTheme(theme: Theme): void {
  if (typeof document !== 'undefined') {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);

    // Update meta theme-color for mobile browsers
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'dark' ? '#1a1a2e' : '#ffffff');
    }
  }
}

export function toggleTheme(): Theme {
  const current = getTheme();
  const next = current === 'light' ? 'dark' : 'light';
  setTheme(next);
  return next;
}

export function initializeTheme(): void {
  const theme = getTheme();
  applyTheme(theme);
}
