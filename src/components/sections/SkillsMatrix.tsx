import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  SKILL_CATEGORIES,
  SKILLS,
  type SkillCategoryId,
  type SkillItem,
  type SkillTier,
} from '../../data/skills';
import { useLanguage } from '../../i18n/LanguageContext';

type FilterId = 'all' | SkillCategoryId;

export function SkillsMatrix() {
  const { t, pick } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const categoryLabelMap = useMemo(() => {
    const map = new Map<SkillCategoryId, string>();
    for (const cat of SKILL_CATEGORIES) {
      map.set(cat.id, pick(cat.label));
    }
    return map;
  }, [pick]);

  const filteredSkills = useMemo(() => {
    if (activeFilter === 'all') {
      return SKILLS;
    }
    return SKILLS.filter((skill) => skill.category === activeFilter);
  }, [activeFilter]);

  const tieredGroups = useMemo(() => {
    const groups: Array<{ tier: SkillTier; items: SkillItem[] }> = [
      {
        tier: 'core',
        items: filteredSkills.filter((skill) => skill.tier === 'core'),
      },
      {
        tier: 'project',
        items: filteredSkills.filter((skill) => skill.tier === 'project'),
      },
    ];
    return groups.filter((group) => group.items.length > 0);
  }, [filteredSkills]);

  const filters: { id: FilterId; label: string; count: number }[] = [
    { id: 'all', label: t.skills.allFilter, count: SKILLS.length },
    ...SKILL_CATEGORIES.map((cat) => ({
      id: cat.id,
      label: pick(cat.label),
      count: SKILLS.filter((s) => s.category === cat.id).length,
    })),
  ];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-border py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-metric mb-3 text-xs tracking-[0.14em] text-fg-muted uppercase">
              <span className="text-accent">{t.skills.index}</span> ·{' '}
              {t.skills.eyebrow}
            </p>
            <h2 id="skills-heading" className="display-section text-fg">
              {t.skills.title}
            </h2>
          </div>
          <p className="text-base leading-relaxed text-fg-muted lg:col-span-5">
            {t.skills.subtitle}
          </p>
        </div>

        {/* Category filter bar */}
        <div
          role="tablist"
          aria-label={t.skills.title}
          className="mb-12 flex flex-wrap gap-2 border-b border-border pb-5"
        >
          {filters.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(filter.id)}
                className={`font-mono-metric relative inline-flex min-h-10 cursor-pointer items-center border px-4 py-2 text-xs tracking-[0.08em] uppercase transition-all duration-200 ${
                  isSelected
                    ? 'border-fg text-bg hover:-translate-y-px hover:border-accent'
                    : 'border-border text-fg-muted hover:-translate-y-px hover:border-fg hover:bg-surface hover:text-fg'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 bg-fg"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <span>{filter.label}</span>
                  <span
                    className={
                      isSelected ? 'text-bg/85' : 'text-fg-muted'
                    }
                  >
                    {String(filter.count).padStart(2, '0')}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Two-tier honest skill matrix (Industry/Education vs AI-assisted Personal Projects) */}
        <div className="space-y-14">
          {tieredGroups.map(({ tier, items }) => {
            const tierMeta = t.skills.tiers[tier];
            return (
              <div key={tier}>
                <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h3 className="font-display-editorial text-2xl text-fg md:text-3xl">
                      {tierMeta.title}
                    </h3>
                    <span
                      className={`font-mono-metric inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-xs ${
                        tier === 'core'
                          ? 'border-accent-tech/40 bg-surface text-accent-tech'
                          : 'border-border bg-surface text-fg-muted'
                      }`}
                    >
                      <span
                        className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${
                          tier === 'core' ? 'bg-accent-tech' : 'bg-fg-muted'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{String(items.length).padStart(2, '0')}</span>
                    </span>
                  </div>
                  <p className="max-w-xl text-xs leading-relaxed text-fg-muted sm:text-right">
                    {tierMeta.description}
                  </p>
                </div>

                <motion.div
                  layout
                  className="grid grid-cols-1 border-t border-l border-border md:grid-cols-2 lg:grid-cols-3"
                >
                  <AnimatePresence mode="popLayout">
                    {items.map((skill) => (
                      <motion.article
                        key={skill.name.fr}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="group relative flex flex-col justify-between border-r border-b border-border bg-bg p-6 transition-colors duration-200 hover:bg-surface/80"
                      >
                        {/* Tactile top hairline accent sweep on hover */}
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute top-0 right-0 left-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${
                            tier === 'core' ? 'bg-accent-tech' : 'bg-accent'
                          }`}
                        />

                        <div>
                          <span className="font-mono-metric text-xs tracking-[0.08em] text-accent uppercase">
                            {categoryLabelMap.get(skill.category)}
                          </span>
                          <h4 className="mt-2 text-base font-medium leading-snug text-fg">
                            {pick(skill.name)}
                          </h4>
                        </div>

                        <div className="mt-5 border-t border-border pt-3">
                          <span className="font-mono-metric block text-xs text-fg-muted">
                            {t.skills.proofLabel}
                          </span>
                          <ul className="mt-1.5 flex flex-wrap gap-x-2 gap-y-1">
                            {skill.proofs.map((proof, index) => (
                              <li
                                key={proof}
                                className={`font-mono-metric inline-flex items-center gap-2 text-xs ${
                                  tier === 'core'
                                    ? 'text-accent-tech'
                                    : 'text-fg-muted'
                                }`}
                              >
                                <span>{proof}</span>
                                {index < skill.proofs.length - 1 && (
                                  <span
                                    className="text-border"
                                    aria-hidden="true"
                                  >
                                    /
                                  </span>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
