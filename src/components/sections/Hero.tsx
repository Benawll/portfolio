import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { CANDIDATE_PROFILE } from '../../data/skills';
import { useSmoothScroll } from '../layout/SmoothScrollProvider';

export function Hero() {
  const { t } = useLanguage();
  const { scrollTo } = useSmoothScroll();

  const proofs = [
    {
      title: t.hero.proofs.experienceTitle,
      detail: t.hero.proofs.experienceDetail,
      highlight: false,
    },
    {
      title: t.hero.proofs.degreeTitle,
      detail: t.hero.proofs.degreeDetail,
      highlight: false,
    },
    {
      title: t.hero.proofs.stackTitle,
      detail: t.hero.proofs.stackDetail,
      highlight: false,
    },
    {
      title: t.hero.proofs.availabilityTitle,
      detail: t.hero.proofs.availabilityDetail,
      highlight: true,
    },
  ];

  return (
    <section
      aria-label="Introduction"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between pt-24 pb-10 lg:pt-28 lg:pb-12"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-6 lg:px-10">
        {/* Top editorial status bar — scannable, non-squished live dot */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <p className="font-mono-metric inline-flex items-center gap-2.5 text-xs tracking-[0.06em] text-fg">
            <span className="relative inline-flex h-2.5 w-2.5 shrink-0 items-center justify-center">
              <span
                className="animate-status-pulse absolute inset-0 rounded-full bg-accent-tech"
                aria-hidden="true"
              />
              <span
                className="relative inline-block h-2 w-2 rounded-full bg-accent-tech"
                aria-hidden="true"
              />
            </span>
            <span>{t.hero.eyebrow}</span>
          </p>
          <span className="font-mono-metric hidden text-xs tracking-[0.08em] text-fg-muted md:inline">
            {t.hero.sectionCounter}
          </span>
        </div>

        {/* Centerpiece monumental headline — LCP-safe (opacity always 1 on first paint) */}
        <div className="my-auto py-10 lg:py-14">
          <h1 className="display-hero max-w-5xl text-fg">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '18%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                {t.hero.titleLine1}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '22%' }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.72,
                  delay: 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block italic text-accent"
              >
                {t.hero.titleLine2}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                initial={{ y: '26%' }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.78,
                  delay: 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block"
              >
                {t.hero.titleLine3}
              </motion.span>
            </span>
          </h1>

          {/* Subtitle + Dual CTA aligned cleanly on one row on desktop */}
          <div className="mt-9 grid gap-8 lg:grid-cols-12 lg:items-end">
            <p className="max-w-2xl text-base leading-relaxed text-fg-muted md:text-[17px] lg:col-span-7">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 lg:col-span-5 lg:flex-nowrap lg:justify-end">
              <a
                href="#experience"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#experience');
                }}
                className="editorial-cta-primary font-mono-metric group inline-flex min-h-11 items-center gap-2.5 border border-fg bg-fg px-5 py-3 text-xs tracking-[0.1em] text-bg uppercase whitespace-nowrap"
              >
                <span>{t.hero.ctaExperience}</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  strokeWidth={1.5}
                />
              </a>

              <a
                href={CANDIDATE_PROFILE.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-cta-secondary font-mono-metric group inline-flex min-h-11 items-center gap-2.5 border border-border bg-bg px-5 py-3 text-xs tracking-[0.1em] text-fg uppercase whitespace-nowrap hover:border-fg"
              >
                <span>{t.hero.ctaCv}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom factual proofs bar (Swiss hairline grid) */}
        <dl className="grid grid-cols-1 gap-y-5 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
          {proofs.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-1 pr-4 lg:border-r lg:border-border lg:last:border-r-0"
            >
              <dt
                className={`order-1 font-mono-metric text-base font-medium tracking-tight sm:text-lg ${
                  item.highlight ? 'text-accent-tech' : 'text-fg'
                }`}
              >
                {item.title}
              </dt>
              <dd className="order-2 font-mono-metric text-xs leading-snug text-fg-muted">
                {item.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
