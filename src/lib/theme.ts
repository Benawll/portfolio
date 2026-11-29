export type EditorialTheme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'portfolio-theme';

const THEME_META_COLOR: Record<EditorialTheme, string> = {
  light: '#F5F2EB',
  dark: '#111110',
};

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function getInitialTheme(): EditorialTheme {
  if (typeof window === 'undefined') {
    return 'light';
  }
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') {
      return stored;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'light';
}

export function applyEditorialTheme(mode: EditorialTheme): void {
  if (typeof document === 'undefined') {
    return;
  }
  document.documentElement.dataset.theme = mode;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', THEME_META_COLOR[mode]);
  }
}
