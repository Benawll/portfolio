import { useEffect, useState, type MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { CANDIDATE_PROFILE } from '../../data/skills';
import { LanguageToggle } from '../ui/LanguageToggle';
import { ThemeToggle } from '../ui/ThemeToggle';
import { useSmoothScroll } from './SmoothScrollProvider';

const SECTION_IDS = ['approach', 'experience', 'projects', 'skills', 'contact'] as const;

export function Navbar() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { scrollTo } = useSmoothScroll();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (pathname !== '/' || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setActiveSection(pathname.startsWith('/projects/') ? 'projects' : '');
      return;
    }

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.02 },
    );

    elements.forEach((el) => observer.observe(el));

    const handleTopReset = () => {
      if (window.scrollY < 260) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', handleTopReset, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleTopReset);
    };
  }, [pathname]);

  const navItems = [
    { id: 'approach', href: '#approach', label: t.nav.approach },
    { id: 'experience', href: '#experience', label: t.nav.experience },
    { id: 'projects', href: '#projects', label: t.nav.projects },
    { id: 'skills', href: '#skills', label: t.nav.skills },
    { id: 'contact', href: '#contact', label: t.nav.contact },
  ];

  const handleAnchorClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    setMobileOpen(false);

    if (pathname !== '/') {
      navigate(`/${href}`);
      return;
    }

    scrollTo(href);
  };

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    if (pathname === '/') {
      event.preventDefault();
      scrollTo(0);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-bg/95 backdrop-blur-[2px] transition-colors duration-300">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-fg focus:px-4 focus:py-2 focus:text-xs focus:text-bg"
      >
        {t.nav.skipToContent}
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Monogram — accessible name always matches visible text */}
        <Link
          to="/"
          onClick={handleLogoClick}
          className="group inline-flex min-h-10 items-baseline gap-3 py-2 pr-2"
        >
          <span className="font-display-editorial text-2xl tracking-tight text-fg transition-colors group-hover:text-accent">
            {CANDIDATE_PROFILE.monogram}
          </span>
          <span className="font-mono-metric sr-only text-xs tracking-[0.12em] text-fg-muted uppercase sm:not-sr-only">
            {CANDIDATE_PROFILE.fullName}
          </span>
        </Link>

        {/* Desktop navigation with spring active section spy */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`font-mono-metric relative py-2 text-xs tracking-[0.12em] uppercase transition-colors ${
                  isActive
                    ? 'text-fg'
                    : 'text-fg-muted hover:text-fg after:absolute after:right-0 after:bottom-1 after:left-0 after:h-px after:origin-left after:scale-x-0 after:bg-fg after:transition-transform after:duration-200 hover:after:scale-x-100'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute right-0 bottom-1 left-0 h-[1.5px] bg-accent"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <ThemeToggle />
          <LanguageToggle />

          <a
            href={CANDIDATE_PROFILE.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-cta-primary font-mono-metric group hidden h-9 items-center gap-1.5 border border-fg bg-fg px-4 text-xs tracking-[0.1em] text-bg uppercase sm:inline-flex"
          >
            <span>{t.nav.cvPdf}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-border text-fg transition-colors hover:border-fg hover:bg-surface md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-border bg-bg md:hidden"
          >
            <div className="flex flex-col divide-y divide-border px-6 py-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href)}
                  className="font-mono-metric py-3.5 text-xs tracking-[0.12em] text-fg uppercase transition-colors hover:text-accent"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={CANDIDATE_PROFILE.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="font-mono-metric flex items-center justify-between py-3.5 text-xs tracking-[0.12em] text-accent uppercase"
              >
                <span>{t.nav.cvPdf}</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* 1.5px Terracotta scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] origin-left bg-accent"
      />
    </header>
  );
}
