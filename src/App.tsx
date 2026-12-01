import { useCallback, useMemo } from 'react';
import { TooltipProvider } from '@/src/components/ui/tooltip';
import { Navbar } from '@/src/components/layout/Navbar';
import { HeroSection } from '@/src/components/sections/HeroSection';
import { ProjectsSection } from '@/src/components/sections/ProjectsSection';
import { JourneySection } from '@/src/components/sections/JourneySection';
import { TechStackSection } from '@/src/components/sections/TechStackSection';
import { AboutSection } from '@/src/components/sections/AboutSection';
import { ContactSection } from '@/src/components/sections/ContactSection';
import { Footer } from '@/src/components/layout/Footer';
import { navItems } from '@/src/data/site';
import { useActiveSection } from '@/src/hooks/useActiveSection';
import type { SectionId } from '@/src/types/portfolio';

export default function App() {
  const sectionIds = useMemo(
    () => navItems.map((item) => item.id),
    []
  );
  const activeSection = useActiveSection(sectionIds);

  const handleNavigate = useCallback((sectionId: SectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${sectionId}`);
    }
  }, []);

  const handleBackToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.replaceState(null, '', '#home');
  }, []);

  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
        >
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        <main id="main-content" className="flex-1">
          <HeroSection onNavigate={handleNavigate} />
          <ProjectsSection />
          <JourneySection />
          <TechStackSection />
          <AboutSection />
          <ContactSection />
        </main>

        <Footer onBackToTop={handleBackToTop} />
      </div>
    </TooltipProvider>
  );
}
