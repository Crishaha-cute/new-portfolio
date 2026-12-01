import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Github, Globe } from 'lucide-react';
import { personalInfo, socialLinks } from '@/src/data/site';
import type { SectionId } from '@/src/types/portfolio';
import { Button } from '@/src/components/ui/button';
import { Separator } from '@/src/components/ui/separator';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/src/components/ui/tooltip';

interface HeroSectionProps {
  onNavigate: (sectionId: SectionId) => void;
}

const easeEditorial: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const handleAnchor = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId
  ) => {
    event.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-[1120px] px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
        {/* Left editorial column: Identity, role, introduction, actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: easeEditorial }}
          className="lg:col-span-7 flex flex-col"
        >
          {/* Quiet unboxed metadata kicker */}
          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-[0.04em] text-muted-foreground">
            <span className="text-foreground">{personalInfo.subtitle}</span>
            <span aria-hidden="true" className="text-border">
              /
            </span>
            <span>{personalInfo.universityShort}</span>
            <span aria-hidden="true" className="text-border">
              /
            </span>
            <span>{personalInfo.location}</span>
          </p>

          {/* Main editorial display heading */}
          <h1
            id="hero-heading"
            className="mt-5 font-display text-[clamp(2.5rem,5.4vw,4.25rem)] font-bold leading-[1.04] tracking-[-0.03em] text-foreground"
          >
            {personalInfo.name}
          </h1>

          {/* Clear professional title */}
          <p className="mt-3 font-display text-xl font-medium tracking-[-0.015em] text-accent sm:text-2xl">
            {personalInfo.title}
          </p>

          {/* Natural, authentic personal introduction */}
          <p className="mt-6 max-w-[58ch] text-[15px] leading-[1.72] text-muted-foreground sm:text-base">
            {personalInfo.heroIntro}
          </p>

          {/* Primary & secondary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Button asChild size="lg">
              <a
                href="#projects"
                onClick={(e) => handleAnchor(e, 'projects')}
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>

            <Button asChild variant="outline" size="lg">
              <a
                href="#contact"
                onClick={(e) => handleAnchor(e, 'contact')}
              >
                <span>Get in Touch</span>
              </a>
            </Button>
          </div>

          {/* Social links row */}
          <div className="mt-10 border-t border-border pt-6">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {socialLinks.map((social) => {
                const Icon = social.id === 'github' ? Github : Globe;
                return (
                  <Tooltip key={social.id}>
                    <TooltipTrigger asChild>
                      <a
                        href={social.href}
                        target={social.external ? '_blank' : undefined}
                        rel={
                          social.external ? 'noopener noreferrer' : undefined
                        }
                        className="group inline-flex min-h-[40px] items-center gap-2 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground whitespace-nowrap shrink-0"
                      >
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="font-medium text-foreground/90 group-hover:text-foreground">
                          {social.label}
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </a>
                    </TooltipTrigger>
                    <TooltipContent>
                      {social.isPlaceholder
                        ? `${social.label} link (update in src/data/site.ts)`
                        : social.handle}
                    </TooltipContent>
                  </Tooltip>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right architectural profile card: strictly verified details, hairline structure */}
        <motion.aside
          aria-label="Developer profile overview"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: easeEditorial }}
          className="lg:col-span-5 lg:mt-2"
        >
          <div className="rounded-lg border border-border bg-card p-6 sm:p-7">
            <div className="flex items-baseline justify-between gap-4 pb-5">
              <span className="text-xs font-medium text-muted-foreground">
                Profile
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {personalInfo.website}
              </span>
            </div>

            <Separator />

            <dl className="divide-y divide-border">
              {personalInfo.profileFacts.map((fact) => (
                <div key={fact.label} className="py-4 first:pt-5 last:pb-5">
                  <dt className="text-xs text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-foreground">
                    {fact.value}
                  </dd>
                  {fact.secondary && (
                    <dd className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      {fact.secondary}
                    </dd>
                  )}
                </div>
              ))}
            </dl>

            <Separator />

            <div className="pt-5">
              <p className="text-xs text-muted-foreground">Areas of Interest</p>
              <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-foreground">
                {personalInfo.focusAreas.map((area, idx) => (
                  <span key={area} className="inline-flex items-center gap-2">
                    <span>{area}</span>
                    {idx < personalInfo.focusAreas.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="text-muted-foreground/60"
                      >
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
