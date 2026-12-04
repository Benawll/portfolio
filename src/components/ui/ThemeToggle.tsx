import { AnimatePresence, motion } from 'framer-motion';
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
      className="group inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-border bg-bg text-fg-muted transition-all duration-200 hover:-translate-y-px hover:border-fg hover:bg-surface hover:text-fg active:translate-y-0"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={{ rotate: -45, opacity: 0, scale: 0.8 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 45, opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex transition-transform duration-200 group-hover:rotate-12"
          >
            <Sun className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ rotate: 45, opacity: 0, scale: 0.8 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -45, opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex transition-transform duration-200 group-hover:-rotate-12"
          >
            <Moon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
