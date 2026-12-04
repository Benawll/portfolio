import { motion } from 'framer-motion';
import { useLanguage, type Language } from '../../i18n/LanguageContext';

const LANGUAGES: Language[] = ['fr', 'en'];

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="font-mono-metric inline-flex h-9 items-center border border-border p-0.5 text-xs tracking-wider uppercase"
    >
      {LANGUAGES.map((code) => {
        const isActive = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={isActive}
            className={`relative inline-flex h-full cursor-pointer items-center px-2.5 transition-all duration-200 ${
              isActive
                ? 'text-bg hover:opacity-85'
                : 'text-fg-muted hover:bg-surface hover:text-fg'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="language-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute inset-0 bg-fg"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{code.toUpperCase()}</span>
          </button>
        );
      })}
    </div>
  );
}
