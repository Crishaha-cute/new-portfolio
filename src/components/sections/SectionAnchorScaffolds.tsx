import type { SectionId } from '@/src/types/portfolio';

interface SectionScaffoldProps {
  id: SectionId;
  index: string;
  title: string;
  summary: string;
}

/**
 * Lightweight structural anchor for upcoming phases so navigation scrolling
 * and active section tracking remain consistent in DOM order.
 */
export function SectionScaffold({
  id,
  index,
  title,
  summary,
}: SectionScaffoldProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 sm:py-16"
    >
      <div className="border-t border-border pt-12">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-baseline">
          <div className="md:col-span-4">
            <h2
              id={`${id}-heading`}
              className="font-display text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl"
            >
              <span className="mr-2.5 font-mono text-xs font-normal text-muted-foreground tabular-nums">
                {index}.
              </span>
              {title}
            </h2>
          </div>
          <p className="md:col-span-8 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
            {summary}
          </p>
        </div>
      </div>
    </section>
  );
}
