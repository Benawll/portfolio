import { useEffect } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/sections/Hero';
import { ExperienceTimeline } from '../components/sections/ExperienceTimeline';
import { HorizontalProjects } from '../components/sections/HorizontalProjects';
import { SkillsMatrix } from '../components/sections/SkillsMatrix';
import { ContactSection } from '../components/sections/ContactSection';
import { applyEditorialTheme } from '../lib/theme';

export function HomePage() {
  useEffect(() => {
    applyEditorialTheme('light', true);
    return () => {
      applyEditorialTheme('light', true);
    };
  }, []);

  return (
    <div className="min-h-screen bg-bg text-fg">
      <Navbar />
      <main id="main-content">
        <Hero />
        <ExperienceTimeline />
        <HorizontalProjects />
        <SkillsMatrix />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
