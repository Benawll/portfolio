import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../i18n/LanguageContext';

export function ApproachSection() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="border-t border-border bg-surface/40 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section header */}
        <div className="mb-14 border-b border-border pb-8">
          <p className="font-mono-metric mb-3 text-xs tracking-[0.14em] text-fg-muted uppercase">
            <span className="text-accent">{t.approach.index}</span> ·{' '}
            {t.approach.eyebrow}
          </p>
          <h2 id="approach-heading" className="display-section text-fg">
            {t.approach.title}
          </h2>
        </div>

        {/* 2-column Swiss grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0">
          {/* Column 1 — Mon fil conducteur */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between lg:col-span-6 lg:border-r lg:border-border lg:pr-12"
          >
            <div>
              <h3 className="font-display-editorial text-2xl text-fg md:text-3xl">
                {t.approach.col1Title}
              </h3>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-fg-muted">
                {t.approach.col1Paragraph1}
              </p>

              <p className="mt-5 max-w-2xl border-l-2 border-accent-tech pl-4 text-base leading-relaxed text-fg">
                {t.approach.col1Paragraph2}
              </p>
            </div>

            {/* Minimal hairline milestones */}
            <dl className="mt-10 grid grid-cols-1 border-t border-l border-border sm:grid-cols-2">
              {t.approach.milestones.map((milestone) => (
                <div
                  key={milestone.label}
                  className="border-r border-b border-border bg-bg p-4"
                >
                  <dt className="font-mono-metric text-xs font-medium text-fg">
                    {milestone.label}
                  </dt>
                  <dd className="font-mono-metric mt-1 text-xs text-fg-muted">
                    {milestone.meta}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Column 2 — Double approche IA : Concevoir & Cadrer */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.45,
              delay: 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-6 lg:pl-12"
          >
            <h3 className="font-display-editorial text-2xl text-fg md:text-3xl">
              {t.approach.col2Title}
            </h3>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-fg-muted md:text-base">
              {t.approach.col2Subtitle}
            </p>

            <ol className="mt-8 divide-y divide-border border-y border-border">
              {t.approach.pillars.map((pillar) => (
                <li
                  key={pillar.code}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4"
                >
                  <span className="font-mono-metric text-xs tracking-[0.12em] text-accent sm:col-span-2 sm:pt-1">
                    {pillar.code}
                  </span>
                  <div className="sm:col-span-10">
                    <h4 className="text-base font-medium leading-snug text-fg">
                      {pillar.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                      {pillar.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
