import { upcomingSectionScaffolds } from '@/src/data/site';

/**
 * Lightweight Phase 1 section anchors so all navigation links and hero CTAs
 * scroll smoothly and activate the navigation state indicator cleanly.
 * Each section will be replaced with its full implementation in Phases 2–5.
 */
export function SectionAnchorScaffolds() {
  return (
    <div className="mx-auto max-w-[1120px] px-5 pb-24 sm:px-8">
      {upcomingSectionScaffolds.map((section) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-heading`}
          className="border-t border-border py-16 sm:py-20"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-baseline">
            <div className="md:col-span-4">
              <h2
                id={`${section.id}-heading`}
                className="font-display text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl"
              >
                <span className="mr-2.5 font-mono text-xs font-normal text-muted-foreground tabular-nums">
                  {section.index}.
                </span>
                {section.title}
              </h2>
            </div>
            <p className="md:col-span-8 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
              {section.summary}
            </p>
          </div>
        </section>
      ))}
    </div>
  );
}
