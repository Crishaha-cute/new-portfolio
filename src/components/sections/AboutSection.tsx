import { motion } from 'motion/react';
import { personalInfo } from '@/src/data/site';
import { aboutHighlights, aboutSecondaryNote } from '@/src/data/journey';

const easeEditorial: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-[1120px] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="border-t border-border pt-14 sm:pt-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left editorial introduction */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: easeEditorial }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs text-muted-foreground tabular-nums">
              04. Personal Introduction
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl"
            >
              About
            </h2>

            <p className="mt-6 max-w-[60ch] text-base leading-[1.78] text-foreground sm:text-[1.08rem]">
              {personalInfo.aboutIntro}
            </p>

            <p className="mt-5 max-w-[60ch] text-[15px] leading-[1.75] text-muted-foreground">
              {aboutSecondaryNote}
            </p>
          </motion.div>

          {/* Right structured factual summary */}
          <motion.aside
            aria-label="Academic and personal details"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: easeEditorial }}
            className="lg:col-span-5 lg:pt-9"
          >
            <dl className="divide-y divide-border border-y border-border">
              {aboutHighlights.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-12 gap-4 py-3.5 items-baseline"
                >
                  <dt className="col-span-4 text-xs text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="col-span-8 text-sm font-medium text-foreground text-right">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
