import { ArrowUpRight, Github, Info } from 'lucide-react';
import type { FeaturedProject } from '@/src/types/portfolio';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/src/components/ui/dialog';
import { Button } from '@/src/components/ui/button';
import { Separator } from '@/src/components/ui/separator';
import { ProjectPreview } from '@/src/components/projects/ProjectPreview';

interface ProjectDetailDialogProps {
  project: FeaturedProject | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDetailDialog({
  project,
  open,
  onOpenChange,
}: ProjectDetailDialogProps) {
  if (!project) return null;

  const isInDevelopment = project.status === 'In Development';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            <span className="font-mono tabular-nums">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span
              className={
                isInDevelopment
                  ? 'font-medium text-accent'
                  : 'text-muted-foreground'
              }
            >
              {project.status}
            </span>
          </p>
          <DialogTitle>{project.name}</DialogTitle>
          <DialogDescription>{project.description}</DialogDescription>
        </DialogHeader>

        <div className="mt-4 space-y-6">
          <div>
            <ProjectPreview project={project} />
            <p className="mt-2 text-xs text-muted-foreground">
              {project.previewCaption}
            </p>
          </div>

          {project.extendedDescription && (
            <p className="text-sm leading-[1.7] text-muted-foreground">
              {project.extendedDescription}
            </p>
          )}

          {project.isPlaceholder && project.placeholderNote && (
            <div className="flex items-start gap-3 rounded-md border border-dashed border-border bg-secondary/40 p-4 text-xs leading-relaxed text-muted-foreground">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
              <p>{project.placeholderNote}</p>
            </div>
          )}

          <Separator />

          {/* Features or Planned Features */}
          <div>
            <h3 className="text-xs font-medium text-muted-foreground">
              {project.featuresHeading}
            </h3>
            {project.features.length > 0 ? (
              <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                {project.features.map((feature, idx) => (
                  <li
                    key={feature}
                    className="flex items-baseline gap-2.5 text-sm text-foreground"
                  >
                    <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">
                No verified feature list available yet. Add verified features in{' '}
                <span className="font-mono text-xs text-foreground">
                  src/data/projects.ts
                </span>
                .
              </p>
            )}
          </div>

          <Separator />

          {/* Technologies or Planned Technologies */}
          <div>
            <h3 className="text-xs font-medium text-muted-foreground">
              {project.technologiesHeading}
            </h3>
            {project.technologies.length > 0 ? (
              <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-foreground">
                {project.technologies.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2">
                    <span>{tech}</span>
                    {idx < project.technologies.length - 1 && (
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
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">
                Not yet specified. Add verified technologies in{' '}
                <span className="font-mono text-xs text-foreground">
                  src/data/projects.ts
                </span>
                .
              </p>
            )}
          </div>
        </div>

        <Separator className="mt-6" />

        <DialogFooter className="mt-4">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <Button asChild size="sm">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </Button>
            )}

            {project.githubUrl && (
              <Button asChild variant="outline" size="sm">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </Button>
            )}

            {!project.liveUrl && !project.githubUrl && (
              <p className="text-xs text-muted-foreground">
                Live demo and GitHub links can be configured in{' '}
                <span className="font-mono text-[11px] text-foreground">
                  src/data/projects.ts
                </span>
                .
              </p>
            )}
          </div>

          <DialogClose asChild>
            <Button variant="outline" size="sm">
              Close
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
