import { useState } from 'react';
import type { FeaturedProject } from '@/src/types/portfolio';
import { cn } from '@/src/lib/utils';

interface ProjectPreviewProps {
  project: FeaturedProject;
  interactive?: boolean;
  className?: string;
}

function LearnMateSchematic() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col justify-between bg-secondary/50 p-5 sm:p-6 text-foreground"
    >
      {/* Top quiet schematic bar */}
      <div className="flex items-center justify-between border-b border-border pb-3">
        <span className="font-display text-xs font-semibold tracking-[-0.01em] text-foreground">
          LearnMate AI
        </span>
        <span className="font-mono text-[11px] text-muted-foreground">
          Laravel · React · Gemini AI
        </span>
      </div>

      {/* Two-portal architectural schematic */}
      <div className="my-auto grid grid-cols-2 gap-3 py-4">
        <div className="rounded-md border border-border bg-card p-3.5">
          <p className="font-mono text-[10px] text-muted-foreground">
            01 · Student Portal
          </p>
          <p className="mt-1.5 font-display text-xs font-semibold text-foreground">
            Interactive Study
          </p>
          <ul className="mt-2 space-y-1 text-[11px] leading-snug text-muted-foreground">
            <li>AI Quizzes &amp; Flashcards</li>
            <li>Virtual Learning Pet</li>
            <li>Classroom Leaderboards</li>
          </ul>
        </div>

        <div className="rounded-md border border-border bg-card p-3.5">
          <p className="font-mono text-[10px] text-muted-foreground">
            02 · Teacher Portal
          </p>
          <p className="mt-1.5 font-display text-xs font-semibold text-foreground">
            Classroom Suite
          </p>
          <ul className="mt-2 space-y-1 text-[11px] leading-snug text-muted-foreground">
            <li>Materials Management</li>
            <li>Classroom Organization</li>
            <li>Performance Analytics</li>
          </ul>
        </div>
      </div>

      {/* Bottom schematic rule */}
      <div className="flex items-center justify-between border-t border-border pt-3 text-[11px] text-muted-foreground">
        <span>Educational Platform</span>
        <span className="font-mono text-[10px]">MySQL · REST API</span>
      </div>
    </div>
  );
}

function SuroyBrewPlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col justify-between bg-secondary/35 p-5 sm:p-6 text-foreground"
    >
      <div className="flex items-center justify-between border-b border-border/80 pb-3">
        <span className="font-display text-xs font-semibold text-foreground">
          SuroyBrew
        </span>
        <span className="font-mono text-[11px] text-muted-foreground">
          Placeholder
        </span>
      </div>

      <div className="my-auto flex flex-col items-center justify-center py-6 text-center">
        <div className="w-full max-w-[260px] rounded-md border border-dashed border-border bg-card/70 px-4 py-5">
          <p className="font-display text-sm font-semibold text-foreground">
            Project Preview Pending
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            Attach a verified SuroyBrew screenshot and README details in{' '}
            <span className="font-mono text-[11px] text-foreground">
              src/data/projects.ts
            </span>
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border/80 pt-3 text-[11px] text-muted-foreground">
        <span>Verified Info Only</span>
        <span className="font-mono text-[10px]">Editable Slot</span>
      </div>
    </div>
  );
}

function DungeonZeroSchematic() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#111114] dark:bg-[#0d0d11] p-5 sm:p-6 text-[#fafafa]"
    >
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
        <span className="font-display text-xs font-semibold tracking-[-0.01em] text-white">
          Dungeon Zero
        </span>
        <span className="font-mono text-[11px] text-zinc-400">
          In Development
        </span>
      </div>

      {/* Minimalist first-person perspective dungeon wireframe */}
      <div className="relative my-auto flex flex-1 items-center justify-center py-2">
        <svg
          viewBox="0 0 400 180"
          className="h-full w-full max-h-[155px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer corridor frame */}
          <rect
            x="24"
            y="14"
            width="352"
            height="152"
            stroke="rgba(250,250,250,0.22)"
            strokeWidth="1"
          />
          {/* Mid corridor depth */}
          <rect
            x="92"
            y="42"
            width="216"
            height="96"
            stroke="rgba(250,250,250,0.32)"
            strokeWidth="1"
          />
          {/* Deep chamber archway */}
          <rect
            x="156"
            y="66"
            width="88"
            height="48"
            stroke="rgba(250,250,250,0.52)"
            strokeWidth="1.2"
          />
          {/* Perspective corner rays */}
          <line
            x1="24"
            y1="14"
            x2="156"
            y2="66"
            stroke="rgba(250,250,250,0.18)"
            strokeWidth="1"
          />
          <line
            x1="376"
            y1="14"
            x2="244"
            y2="66"
            stroke="rgba(250,250,250,0.18)"
            strokeWidth="1"
          />
          <line
            x1="24"
            y1="166"
            x2="156"
            y2="114"
            stroke="rgba(250,250,250,0.18)"
            strokeWidth="1"
          />
          <line
            x1="376"
            y1="166"
            x2="244"
            y2="114"
            stroke="rgba(250,250,250,0.18)"
            strokeWidth="1"
          />
          {/* Procedural floor grid lines */}
          <line
            x1="120"
            y1="166"
            x2="176"
            y2="114"
            stroke="rgba(250,250,250,0.12)"
            strokeWidth="1"
          />
          <line
            x1="200"
            y1="166"
            x2="200"
            y2="114"
            stroke="rgba(250,250,250,0.14)"
            strokeWidth="1"
          />
          <line
            x1="280"
            y1="166"
            x2="224"
            y2="114"
            stroke="rgba(250,250,250,0.12)"
            strokeWidth="1"
          />
          <line
            x1="58"
            y1="140"
            x2="342"
            y2="140"
            stroke="rgba(250,250,250,0.12)"
            strokeWidth="1"
          />
          {/* Subtle crosshair center */}
          <line
            x1="194"
            y1="90"
            x2="206"
            y2="90"
            stroke="#60a5fa"
            strokeWidth="1.2"
          />
          <line
            x1="200"
            y1="84"
            x2="200"
            y2="96"
            stroke="#60a5fa"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-zinc-400">
        <span>First-Person Roguelike Concept</span>
        <span className="font-mono text-[10px] text-zinc-300">
          Three.js · R3F · Zustand
        </span>
      </div>
    </div>
  );
}

export function ProjectPreview({
  project,
  interactive = false,
  className,
}: ProjectPreviewProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(project.imageUrl) && !imageFailed;

  return (
    <div
      className={cn(
        'relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-card transition-colors duration-200',
        interactive && 'group-hover:border-foreground/25',
        className
      )}
    >
      {showImage ? (
        <img
          src={project.imageUrl}
          alt={project.imageAlt ?? `${project.name} preview`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className={cn(
            'h-full w-full object-cover transition-transform duration-300 ease-out',
            interactive && 'group-hover:scale-[1.02]'
          )}
        />
      ) : (
        <div
          className={cn(
            'h-full w-full transition-transform duration-300 ease-out',
            interactive && 'group-hover:scale-[1.01]'
          )}
        >
          {project.previewVariant === 'learnmate' && <LearnMateSchematic />}
          {project.previewVariant === 'suroybrew' && <SuroyBrewPlaceholder />}
          {project.previewVariant === 'dungeon-zero' && (
            <DungeonZeroSchematic />
          )}
        </div>
      )}
    </div>
  );
}
