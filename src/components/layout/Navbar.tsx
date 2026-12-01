import { useState } from 'react';
import { Menu } from 'lucide-react';
import { navItems, personalInfo } from '@/src/data/site';
import type { SectionId } from '@/src/types/portfolio';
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

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (sectionId: SectionId) => void;
}

const primaryNavItems = navItems.filter((item) => item.id !== 'contact');
const contactNavItem = navItems.find((item) => item.id === 'contact')!;

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId
  ) => {
    event.preventDefault();
    onNavigate(sectionId);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-display text-base font-semibold tracking-[-0.02em] text-foreground transition-opacity duration-150 hover:opacity-75 whitespace-nowrap shrink-0"
        >
          {personalInfo.shortName}
        </a>

        {/* Zone 2: Clean single-line desktop navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {primaryNavItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative py-1 text-sm transition-colors duration-150 whitespace-nowrap shrink-0',
                  isActive
                    ? 'font-medium text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-0 -bottom-0.5 h-px bg-foreground transition-transform duration-150 origin-left',
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  )}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (desktop) & mobile drawer trigger */}
        <div className="flex items-center shrink-0">
          <Button
            asChild
            variant={activeSection === 'contact' ? 'default' : 'outline'}
            size="sm"
            className="hidden md:inline-flex h-9 px-4 text-xs font-medium"
          >
            <a
              href={contactNavItem.href}
              onClick={(e) => handleLinkClick(e, 'contact')}
              aria-current={activeSection === 'contact' ? 'page' : undefined}
            >
              {contactNavItem.label}
            </a>
          </Button>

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
            <SheetContent side="right" className="justify-between">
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
                        onClick={(e) => handleLinkClick(e, item.id)}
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
              <div className="border-t border-border pt-4 text-xs text-muted-foreground">
                {personalInfo.subtitle} · {personalInfo.universityShort}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
