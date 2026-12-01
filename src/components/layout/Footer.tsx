import { ArrowUp, Github, Globe } from 'lucide-react';
import { personalInfo, socialLinks } from '@/src/data/site';
import { Button } from '@/src/components/ui/button';

interface FooterProps {
  onBackToTop: () => void;
}

export function Footer({ onBackToTop }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        {/* Identity & copyright */}
        <div className="flex flex-col gap-1">
          <p className="font-display text-sm font-semibold tracking-[-0.015em] text-foreground">
            {personalInfo.name}
          </p>
          <p className="text-xs text-muted-foreground tabular-nums">
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>
        </div>

        {/* Social links & back-to-top */}
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => {
              const Icon = social.id === 'github' ? Github : Globe;
              return (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noopener noreferrer' : undefined}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground whitespace-nowrap shrink-0"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{social.label}</span>
                </a>
              );
            })}
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onBackToTop}
            aria-label="Scroll back to top"
            className="h-9 px-3.5 text-xs"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
