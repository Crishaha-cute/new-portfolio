import { motion } from 'motion/react';
import { Cpu, Database, LayoutGrid, Terminal } from 'lucide-react';
import { techCategories } from '@/src/data/stack';
import type { TechCategoryIcon } from '@/src/types/portfolio';

const easeEditorial: [number, number, number, number] = [0.16, 1, 0.3, 1];

const categoryIcons: Record<TechCategoryIcon, typeof LayoutGrid> = {
  frontend: LayoutGrid,
  backend: Terminal,
  database: Database,
  ai: Cpu,
};

export function TechStackSection() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="mx-auto max-w-[1120px] px-5 py-20 sm:px-8 sm:py-28"
    >
      {/* Editorial section header */}
      <div className="border-t border-border pt-14 sm:pt-16">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="font-mono text-xs text-muted-foreground tabular-nums">
              03. Tools &amp; Technologies
            </p>
            <h2
              id="stack-heading"
              className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl"
            >
              Technology Stack
            </h2>
          </div>
          <p className="md:col-span-6 max-w-[54ch] text-sm leading-[1.7] text-muted-foreground md:justify-self-end">
            The languages, frameworks, databases, and creative tools I use and
            continue learning across my personal projects.
          </p>
        </div>
      </div>

      {/* Architectural 2x2 hairline category matrix */}
      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        {techCategories.map((category, idx) => {
          const Icon = categoryIcons[category.icon];

          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.42,
                delay: idx * 0.05,
                ease: easeEditorial,
              }}
              className="flex flex-col justify-between rounded-lg border border-border bg-card p-6 sm:p-7 transition-colors duration-150 hover:border-foreground/20"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {category.index}
                  </span>
                  <Icon
                    className="h-4 w-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-foreground">
                  {category.title}
                </h3>

                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {category.description}
                </p>
              </div>

              <ul
                aria-label={category.title}
                className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2.5 border-t border-border pt-5"
              >
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-foreground/90 transition-colors duration-150 hover:text-foreground"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 shrink-0 rounded-full bg-muted-foreground/70"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
