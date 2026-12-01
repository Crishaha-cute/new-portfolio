import { m } from 'motion/react';
import { journeyMilestones } from '@/src/data/journey';
import { cn } from '@/src/lib/utils';

const easeEditorial: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function JourneySection() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="mx-auto max-w-[1120px] px-5 py-20 sm:px-8 sm:py-28"
    >
      {/* Editorial section header */}
      <div className="border-t border-border pt-14 sm:pt-16">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="font-mono text-xs text-muted-foreground tabular-nums">
              02. Background &amp; Growth
            </p>
            <h2
              id="journey-heading"
              className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl"
            >
              Journey
            </h2>
          </div>
          <p className="md:col-span-6 max-w-[54ch] text-sm leading-[1.7] text-muted-foreground md:justify-self-end">
            My academic path in Computer Science and the hands-on steps shaping
            how I learn and build software.
          </p>
        </div>
      </div>

      {/* Clean editorial timeline */}
      <div className="relative mt-14">
        {/* Subtle vertical rail on mobile & desktop */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-[7px] top-2 w-px bg-border md:left-[calc(33.333%-1px)]"
        />

        <ol className="space-y-10 sm:space-y-12">
          {journeyMilestones.map((milestone, idx) => {
            const isLast = idx === journeyMilestones.length - 1;
            return (
              <m.li
                key={milestone.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.05,
                  ease: easeEditorial,
                }}
                className="relative grid grid-cols-1 gap-3 pl-7 md:grid-cols-12 md:gap-10 md:pl-0"
              >
                {/* Timeline structural marker aligned with rail */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border border-border bg-background md:left-[calc(33.333%-8px)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
                </span>

                {/* Left column: Index and period label */}
                <div className="md:col-span-4 md:pr-8 md:text-right">
                  <p className="font-mono text-xs text-muted-foreground tabular-nums">
                    {milestone.index}
                  </p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">
                    {milestone.period}
                  </p>
                </div>

                {/* Right column: Milestone details */}
                <div
                  className={cn(
                    'md:col-span-8 md:pl-6',
                    !isLast && 'pb-8 border-b border-border/70'
                  )}
                >
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
                    {milestone.title}
                  </h3>

                  {milestone.organization && (
                    <p className="mt-1 text-sm font-medium text-accent">
                      {milestone.organization}
                    </p>
                  )}

                  <p className="mt-3 max-w-[60ch] text-[15px] leading-[1.7] text-muted-foreground">
                    {milestone.description}
                  </p>

                  {milestone.focusPoints && milestone.focusPoints.length > 0 && (
                    <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                      {milestone.focusPoints.map((point, pointIdx) => (
                        <span
                          key={point}
                          className="inline-flex items-center gap-2"
                        >
                          <span className="font-medium text-foreground/85">
                            {point}
                          </span>
                          {pointIdx < milestone.focusPoints!.length - 1 && (
                            <span aria-hidden="true" className="text-border">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              </m.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
