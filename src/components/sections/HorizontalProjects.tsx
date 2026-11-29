import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, ZoomIn } from 'lucide-react';
import { PROJECTS, type Project } from '../../data/projects';
import { CANDIDATE_PROFILE } from '../../data/skills';
import { useLanguage } from '../../i18n/LanguageContext';
import { applyEditorialTheme } from '../../lib/theme';
import { MediaLightbox } from '../ui/MediaFrame';

gsap.registerPlugin(ScrollTrigger);

function ProjectShowcaseCard({
  project,
  index,
  total,
  onOpenMedia,
}: {
  project: Project;
  index: number;
  total: number;
  onOpenMedia: (project: Project) => void;
}) {
  const { t, lang, pick } = useLanguage();
  const primaryMedia = project.media[0];

  return (
    <article
      data-project-panel
      className="py-12 first:pt-0 last:pb-0 lg:py-16"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Editorial project meta & indicators */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <div className="font-mono-metric flex items-center gap-3 text-xs tracking-[0.14em] text-fg-muted uppercase">
              <span className="text-accent">
                {String(index + 1).padStart(2, '0')} /{' '}
                {String(total).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </div>

            <p className="font-mono-metric mt-2 text-[11px] tracking-[0.12em] text-fg-muted uppercase">
              {pick(project.category)}
            </p>

            <h3 className="font-display-editorial mt-3 text-3xl leading-[1.06] text-fg sm:text-4xl lg:text-[2.85rem]">
              {project.name}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-fg-muted md:text-base">
              {pick(project.tagline)}
            </p>

            {/* Measured highlight indicators */}
            <dl className="mt-6 grid grid-cols-3 divide-x divide-border border-y border-border py-4">
              {project.highlightMetrics.map((metric) => (
                <div
                  key={metric.label.fr + metric.value}
                  className="flex flex-col gap-1 px-3 first:pl-0 last:pr-0"
                >
                  <dt className="font-mono-metric text-[10px] tracking-[0.1em] text-fg-muted uppercase">
                    {pick(metric.label)}
                  </dt>
                  <dd className="font-mono-metric text-sm font-medium text-fg sm:text-base">
                    {metric.value}
                  </dd>
                  {metric.detail && (
                    <dd className="font-mono-metric text-[10px] text-fg-muted">
                      {pick(metric.detail)}
                    </dd>
                  )}
                </div>
              ))}
            </dl>

            {/* Compact stack tags */}
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.slice(0, 7).map((tech) => (
                <li
                  key={tech}
                  className="font-mono-metric border border-border px-2 py-0.5 text-[11px] text-fg-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to={`/projects/${project.slug}`}
              className="font-mono-metric inline-flex items-center gap-2 border border-fg bg-fg px-5 py-2.5 text-xs tracking-[0.12em] text-bg uppercase transition-colors hover:border-accent hover:bg-accent"
            >
              <span>{t.projects.viewCaseStudy}</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-metric inline-flex items-center gap-1.5 border border-border px-4 py-2.5 text-xs tracking-[0.12em] text-fg-muted uppercase transition-colors hover:border-fg hover:text-fg"
            >
              <span>{t.projects.viewGithub}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* Real capture frame with lightbox trigger */}
        <figure className="lg:col-span-7">
          <button
            type="button"
            onClick={() => onOpenMedia(project)}
            aria-label={
              lang === 'fr'
                ? `Agrandir la capture : ${pick(primaryMedia.caption)}`
                : `Enlarge capture: ${pick(primaryMedia.caption)}`
            }
            className="group/media relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden border border-border bg-surface text-left transition-colors hover:border-accent"
          >
            <img
              src={primaryMedia.src}
              alt={pick(primaryMedia.alt)}
              width={1440}
              height={900}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/media:scale-[1.02]"
            />
            <span
              aria-hidden="true"
              className="font-mono-metric absolute top-3 right-3 inline-flex items-center gap-1.5 border border-border bg-bg/92 px-2.5 py-1 text-[10px] tracking-[0.12em] text-fg uppercase opacity-0 transition-opacity duration-200 group-hover/media:opacity-100 group-focus-visible/media:opacity-100"
            >
              <ZoomIn className="h-3 w-3" strokeWidth={1.5} />
              <span>{lang === 'fr' ? 'Agrandir' : 'Zoom'}</span>
            </span>
          </button>
          <figcaption className="font-mono-metric mt-3 flex items-center justify-between gap-4 text-[11px] text-fg-muted">
            <span>{pick(primaryMedia.caption)}</span>
            <span className="hidden shrink-0 uppercase sm:inline">
              {project.index} / {String(total).padStart(2, '0')}
            </span>
          </figcaption>
        </figure>
      </div>
    </article>
  );
}

export function HorizontalProjects() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [lightboxProject, setLightboxProject] = useState<Project | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openProjectMedia = (project: Project) => {
    setLightboxProject(project);
    setLightboxIndex(0);
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }

    const themeTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 60%',
      end: 'bottom 45%',
      invalidateOnRefresh: true,
      onEnter: () => applyEditorialTheme('dark'),
      onEnterBack: () => applyEditorialTheme('dark'),
      onLeave: () => applyEditorialTheme('light'),
      onLeaveBack: () => applyEditorialTheme('light'),
    });

    ScrollTrigger.refresh();

    return () => {
      themeTrigger.kill();
    };
  }, []);

  const lightboxItems =
    lightboxProject?.media.filter((item) => item.type === 'image') ?? [];

  return (
    <>
      <section
        ref={sectionRef}
        id="projects"
        aria-labelledby="projects-heading"
        className="relative border-t border-border py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Editorial section header */}
          <div className="mb-14 grid gap-6 border-b border-border pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono-metric mb-3 text-xs tracking-[0.14em] text-fg-muted uppercase">
                <span className="text-accent">{t.projects.index}</span> —{' '}
                {t.projects.eyebrow}
              </p>
              <h2 id="projects-heading" className="display-section text-fg">
                {t.projects.title}
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-fg-muted md:text-base lg:col-span-5">
              {t.projects.subtitle}
            </p>
          </div>

          {/* Clean vertical editorial cards (fast scanning on desktop & mobile) */}
          <div className="divide-y divide-border">
            {PROJECTS.map((project, idx) => (
              <ProjectShowcaseCard
                key={project.id}
                project={project}
                index={idx}
                total={PROJECTS.length}
                onOpenMedia={openProjectMedia}
              />
            ))}
          </div>

          {/* Discreet pointer to additional repositories on GitHub */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <p className="font-mono-metric text-xs text-fg-muted">
              {t.projects.moreReposHint}{' '}
              <a
                href={CANDIDATE_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-fg underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                <span>github.com/Benawll</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </p>
          </div>
        </div>
      </section>

      <MediaLightbox
        items={lightboxItems}
        activeIndex={lightboxProject ? lightboxIndex : null}
        onClose={() => setLightboxProject(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
