import { lazy, Suspense, useState } from 'react';
import { m } from 'motion/react';
import { ArrowUpRight, Github } from 'lucide-react';
import { featuredProjects } from '@/src/data/projects';
import type { FeaturedProject } from '@/src/types/portfolio';
import { cn } from '@/src/lib/utils';
import { Button } from '@/src/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/src/components/ui/tooltip';
import { ProjectPreview } from '@/src/components/projects/ProjectPreview';

const ProjectDetailDialog = lazy(() =>
  import('@/src/components/projects/ProjectDetailDialog').then((mod) => ({
    default: mod.ProjectDetailDialog,
  }))
);

const easeEditorial: [number, number, number, number] = [0.16, 1, 0.3, 1];
const MAX_INLINE_FEATURES = 4;

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] =
    useState<FeaturedProject | null>(null);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-[1120px] px-5 py-20 sm:px-8 sm:py-28"
    >
      {/* Editorial section header */}
      <div className="border-t border-border pt-14 sm:pt-16">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="font-mono text-xs text-muted-foreground tabular-nums">
              01. Selected Work
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl"
            >
              Featured Projects
            </h2>
          </div>
          <p className="md:col-span-6 max-w-[54ch] text-sm leading-[1.7] text-muted-foreground md:justify-self-end">
            Three personal software projects reflecting my focus on web
            applications, practical tooling, and interactive 3D development.
          </p>
        </div>
      </div>

      {/* Editorial vertical showcase list */}
      <div className="mt-14 divide-y divide-border border-t border-border">
        {featuredProjects.map((project, index) => {
          const isEvenRow = index % 2 === 1;
          const isInDevelopment = project.status === 'In Development';
          const visibleFeatures = project.features.slice(
            0,
            MAX_INLINE_FEATURES
          );
          const remainingCount = Math.max(
            0,
            project.features.length - visibleFeatures.length
          );

          return (
            <m.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: easeEditorial }}
              className="group py-12 first:pt-12 last:pb-4 sm:py-16"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 lg:items-center">
                {/* Visual preview column */}
                <div
                  className={cn(
                    'lg:col-span-6',
                    isEvenRow && 'lg:order-last'
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect ${project.name} details`}
                    className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background rounded-lg cursor-pointer"
                  >
                    <ProjectPreview project={project} interactive />
                  </button>
                  <p className="mt-2.5 text-xs text-muted-foreground">
                    {project.previewCaption}
                  </p>
                </div>

                {/* Editorial details column */}
                <div className="lg:col-span-6 flex flex-col">
                  {/* Quiet unboxed metadata line */}
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-muted-foreground">
                    <span className="font-mono tabular-nums text-foreground">
                      {project.index}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span>{project.category}</span>
                    {project.status !== 'Featured Project' && (
                      <>
                        <span aria-hidden="true">/</span>
                        <span
                          className={cn(
                            'font-medium',
                            isInDevelopment
                              ? 'text-accent'
                              : 'text-muted-foreground'
                          )}
                        >
                          {project.status}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Project title */}
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
                    {project.name}
                  </h3>

                  {/* Short natural description */}
                  <p className="mt-3.5 max-w-[54ch] text-[15px] leading-[1.7] text-muted-foreground">
                    {project.description}
                  </p>

                  {/* Highlights or honest placeholder notice */}
                  {project.isPlaceholder && project.placeholderNote ? (
                    <div className="mt-5 rounded-md border border-dashed border-border bg-secondary/35 px-4 py-3.5 text-xs leading-relaxed text-muted-foreground">
                      {project.placeholderNote}
                    </div>
                  ) : (
                    visibleFeatures.length > 0 && (
                      <div className="mt-5">
                        <p className="text-xs font-medium text-muted-foreground">
                          {project.featuresHeading}
                        </p>
                        <ul className="mt-2.5 grid grid-cols-1 gap-x-5 gap-y-1.5 sm:grid-cols-2">
                          {visibleFeatures.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-baseline gap-2 text-sm text-foreground/90"
                            >
                              <span
                                aria-hidden="true"
                                className="text-muted-foreground"
                              >
                                —
                              </span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                        {remainingCount > 0 && (
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="mt-2.5 text-xs font-medium text-accent underline-offset-4 hover:underline cursor-pointer"
                          >
                            +{remainingCount} more{' '}
                            {isInDevelopment ? 'planned features' : 'platform features'}
                          </button>
                        )}
                      </div>
                    )
                  )}

                  {/* Clean unboxed technology line */}
                  <div className="mt-6 border-t border-border pt-4">
                    <p className="text-xs text-muted-foreground">
                      {project.technologiesHeading}
                    </p>
                    {project.technologies.length > 0 ? (
                      <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-foreground">
                        {project.technologies.map((tech, techIdx) => (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-2"
                          >
                            <span>{tech}</span>
                            {techIdx < project.technologies.length - 1 && (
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
                      <p className="mt-1.5 text-xs text-muted-foreground">
                        Pending verified stack documentation
                      </p>
                    )}
                  </div>

                  {/* Actions row */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Button
                      type="button"
                      size="default"
                      onClick={() => setSelectedProject(project)}
                    >
                      <span>View Project</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Button>

                    {project.liveUrl && (
                      <Button asChild variant="outline" size="default">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        </a>
                      </Button>
                    )}

                    {project.githubUrl ? (
                      <Button asChild variant="outline" size="default">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      </Button>
                    ) : (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span
                            tabIndex={0}
                            role="note"
                            aria-label={`${project.name} repository link pending`}
                            className="inline-flex h-11 items-center gap-2 rounded-md border border-border/70 px-4 text-xs text-muted-foreground cursor-default"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Repo link pending</span>
                          </span>
                        </TooltipTrigger>
                        <TooltipContent>
                          Add githubUrl in src/data/projects.ts when available
                        </TooltipContent>
                      </Tooltip>
                    )}
                  </div>
                </div>
              </div>
            </m.article>
          );
        })}
      </div>

      {/* Editorial project detail modal (lazy-loaded on interaction) */}
      {selectedProject !== null && (
        <Suspense fallback={null}>
          <ProjectDetailDialog
            project={selectedProject}
            open
            onOpenChange={(open) => {
              if (!open) setSelectedProject(null);
            }}
          />
        </Suspense>
      )}
    </section>
  );
}
