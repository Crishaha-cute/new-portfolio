import { useEffect, useRef, useState } from 'react';
import { m, useScroll, useSpring } from 'motion/react';
import { Menu } from 'lucide-react';
import { navItems, personalInfo } from '@/src/data/site';
import type { SectionId } from '@/src/types/portfolio';
import type { Theme } from '@/src/hooks/useTheme';
import { cn } from '@/src/lib/utils';
import { Button } from '@/src/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/src/components/ui/sheet';
import { Separator } from '@/src/components/ui/separator';
import { ThemeToggle } from '@/src/components/layout/ThemeToggle';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (sectionId: SectionId) => void;
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({
  activeSection,
  onNavigate,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pendingMobileTargetRef = useRef<SectionId | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDesktopLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId
  ) => {
    event.preventDefault();
    onNavigate(sectionId);
  };

  const handleMobileLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId
  ) => {
    event.preventDefault();
    pendingMobileTargetRef.current = sectionId;
    setMobileOpen(false);
    window.setTimeout(() => {
      onNavigate(sectionId);
      pendingMobileTargetRef.current = null;
    }, 180);
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full border-b transition-colors duration-200',
        isScrolled
          ? 'border-border bg-background/95 backdrop-blur-md'
          : 'border-border/60 bg-background/85 backdrop-blur-sm'
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          onClick={(e) => handleDesktopLinkClick(e, 'home')}
          className="font-display text-base font-semibold tracking-[-0.02em] text-foreground transition-opacity duration-150 hover:opacity-75 whitespace-nowrap shrink-0"
        >
          {personalInfo.shortName}
        </a>

        {/* Zone 2: Clean single-line desktop navigation links with animated active underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleDesktopLinkClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative py-1.5 text-sm transition-colors duration-150 whitespace-nowrap shrink-0',
                  isActive
                    ? 'font-medium text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {item.label}
                {isActive && (
                  <m.span
                    layoutId="navbar-active-indicator"
                    aria-hidden="true"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 36,
                    }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-foreground"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle action + mobile navigation drawer trigger */}
        <div className="flex items-center gap-1 shrink-0">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden h-10 w-10 text-foreground"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="justify-between"
              onCloseAutoFocus={(event) => {
                if (pendingMobileTargetRef.current) {
                  event.preventDefault();
                }
              }}
            >
              <div>
                <SheetHeader className="pb-5">
                  <SheetTitle>{personalInfo.name}</SheetTitle>
                  <SheetDescription>{personalInfo.website}</SheetDescription>
                </SheetHeader>
                <Separator />
                <nav
                  aria-label="Mobile navigation"
                  className="mt-5 flex flex-col gap-1"
                >
                  {navItems.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        onClick={(e) => handleMobileLinkClick(e, item.id)}
                        aria-current={isActive ? 'page' : undefined}
                        className={cn(
                          'flex min-h-[44px] items-center justify-between rounded-md px-3 text-sm transition-colors duration-150 whitespace-nowrap',
                          isActive
                            ? 'bg-secondary font-medium text-foreground'
                            : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground'
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="font-mono text-[11px] text-muted-foreground">
                            Current
                          </span>
                        )}
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-3 border-t border-border pt-4">
                <ThemeToggle
                  theme={theme}
                  onToggle={onToggleTheme}
                  showLabel
                />
                <p className="px-1 text-xs text-muted-foreground">
                  {personalInfo.subtitle} · {personalInfo.universityShort}
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Subtle compositor-only reading progress hairline */}
      <m.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[1.5px] w-full origin-left bg-accent/80"
      />
    </header>
  );
}
