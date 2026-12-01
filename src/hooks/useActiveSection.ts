import { useEffect, useState } from 'react';
import type { SectionId } from '@/src/types/portfolio';

export function useActiveSection(sectionIds: SectionId[]): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>(
    sectionIds[0] ?? 'home'
  );

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visibleEntries.length > 0) {
          const topId = visibleEntries[0].target.id as SectionId;
          setActiveSection(topId);
        }
      },
      {
        rootMargin: '-22% 0px -52% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleBoundaryScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 40) {
        setActiveSection(sectionIds[0] ?? 'home');
        return;
      }

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0 && scrollY >= maxScroll - 40) {
        setActiveSection(sectionIds[sectionIds.length - 1] ?? 'contact');
      }
    };

    window.addEventListener('scroll', handleBoundaryScroll, { passive: true });
    handleBoundaryScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleBoundaryScroll);
    };
  }, [sectionIds]);

  return activeSection;
}
