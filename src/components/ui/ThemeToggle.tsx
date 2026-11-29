import { Moon, Sun } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useTheme } from '../../lib/ThemeContext';

export function ThemeToggle() {
  const { lang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  const label = isDark
    ? lang === 'fr'
      ? 'Activer le mode clair'
      : 'Switch to light mode'
    : lang === 'fr'
      ? 'Activer le mode sombre'
      : 'Switch to dark mode';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className="inline-flex h-[30px] w-[30px] cursor-pointer items-center justify-center border border-border text-fg-muted transition-colors hover:border-fg hover:text-fg"
    >
      {isDark ? (
        <Sun className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
      ) : (
        <Moon className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
      )}
    </button>
  );
}
