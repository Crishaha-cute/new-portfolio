import { useCallback, useMemo } from 'react';
import { TooltipProvider } from '@/src/components/ui/tooltip';
import { Navbar } from '@/src/components/layout/Navbar';
import { HeroSection } from '@/src/components/sections/HeroSection';
import { ProjectsSection } from '@/src/components/sections/ProjectsSection';
import { JourneySection } from '@/src/components/sections/JourneySection';
import { TechStackSection } from '@/src/components/sections/TechStackSection';
import { AboutSection } from '@/src/components/sections/AboutSection';
import { SectionScaffold } from '@/src/components/sections/SectionAnchorScaffolds';
import { navItems, upcomingSectionScaffolds } from '@/src/data/site';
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

  return (
    <TooltipProvider delayDuration={200}>
      <div className="min-h-screen bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
        >
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        <main id="main-content" className="pb-20">
          <HeroSection onNavigate={handleNavigate} />
          <ProjectsSection />
          <JourneySection />
          <TechStackSection />
          <AboutSection />
          <SectionScaffold {...upcomingSectionScaffolds.contact} />
        </main>
      </div>
    </TooltipProvider>
  );
}
