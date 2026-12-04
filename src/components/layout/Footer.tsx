import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { CANDIDATE_PROFILE } from '../../data/skills';
import { useSmoothScroll } from './SmoothScrollProvider';

export function Footer() {
  const { t, lang } = useLanguage();
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="border-t border-border bg-bg text-fg">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <div className="flex items-baseline gap-3">
              <span className="font-display-editorial text-2xl text-fg">
                {CANDIDATE_PROFILE.monogram}
              </span>
              <span className="font-mono-metric text-xs tracking-[0.12em] text-fg-muted uppercase">
                {CANDIDATE_PROFILE.fullName}
              </span>
            </div>
            <p className="font-mono-metric text-xs text-fg-muted">
              {t.contact.footerRights}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href={CANDIDATE_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-metric group inline-flex min-h-10 items-center gap-1 py-2 text-xs tracking-wider text-fg-muted uppercase transition-colors hover:text-accent"
            >
              <span>GitHub</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
              />
            </a>
            <a
              href={CANDIDATE_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-metric group inline-flex min-h-10 items-center gap-1 py-2 text-xs tracking-wider text-fg-muted uppercase transition-colors hover:text-accent"
            >
              <span>LinkedIn</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
              />
            </a>
            <a
              href={CANDIDATE_PROFILE.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-metric group inline-flex min-h-10 items-center gap-1 py-2 text-xs tracking-wider text-fg-muted uppercase transition-colors hover:text-accent"
            >
              <span>{t.nav.cvPdf}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
              />
            </a>
            <button
              type="button"
              onClick={() => scrollTo(0)}
              aria-label={lang === 'fr' ? 'Retour en haut' : 'Back to top'}
              className="editorial-cta-secondary font-mono-metric group inline-flex min-h-10 cursor-pointer items-center gap-1.5 border border-border px-3.5 py-2 text-xs tracking-wider text-fg-muted uppercase hover:border-fg hover:text-fg"
            >
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
              />
              <span>{lang === 'fr' ? 'Haut' : 'Top'}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
