"use client";

import { motion } from "framer-motion";
import type { CaseStudyContent } from "@/lib/content";
import { Counter } from "@/components/Counter";

type Props = {
  cs: CaseStudyContent;
  demo: React.ReactNode;
};

export function CaseStudy({ cs, demo }: Props) {
  return (
    <section
      id={cs.id}
      aria-labelledby={`${cs.id}-title`}
      className="relative py-16 sm:py-28 scroll-mt-20"
    >
      <div className="section-divider mb-10 sm:mb-14" aria-hidden />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
          className="grid sm:grid-cols-[1fr_2fr] gap-10 sm:gap-16 mb-12"
        >
          <div className="space-y-1">
            <div className="mono-label flex items-center gap-3">
              <span className="font-mono text-accent">{cs.index}</span>
              <span>{cs.dates}</span>
            </div>
            <div className="font-mono text-xs text-muted-2">{cs.org}</div>
          </div>
          <div>
            <h2
              id={`${cs.id}-title`}
              className="font-sans text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] tracking-[-0.02em] text-foreground mb-3"
            >
              {cs.name}
            </h2>
            <p className="text-lg sm:text-xl text-muted leading-snug max-w-2xl">
              {cs.oneLiner}
            </p>
          </div>
        </motion.div>

        {/* The Bet */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.32, 0.72, 0, 1] }}
          className="grid sm:grid-cols-[1fr_2fr] gap-10 sm:gap-16 mb-12 sm:mb-16"
        >
          <div className="mono-label pt-2">The bet</div>
          <blockquote className="pull-quote text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.15] text-foreground border-l-2 border-accent pl-6">
            “{cs.bet}”
          </blockquote>
        </motion.div>

        {/* The Constraint */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.32, 0.72, 0, 1] }}
          className="grid sm:grid-cols-[1fr_2fr] gap-10 sm:gap-16 mb-12 sm:mb-16"
        >
          <div className="mono-label pt-2">The constraint</div>
          <p className="text-base sm:text-lg text-muted leading-relaxed max-w-3xl">
            {cs.constraint}
          </p>
        </motion.div>

        {/* The Build */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
          className="grid sm:grid-cols-[1fr_2fr] gap-10 sm:gap-16 mb-16"
        >
          <div className="mono-label pt-2">The build</div>
          <ul className="space-y-3 max-w-3xl">
            {cs.build.map((item, i) => (
              <li
                key={i}
                className="flex gap-4 items-start text-sm sm:text-base text-foreground/90 leading-relaxed"
              >
                <span className="font-mono text-xs text-accent pt-1.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Demo */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
          className="mb-16 sm:mb-20"
          data-cursor="demo"
        >
          <div className="mono-label mb-4 flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent-2 animate-pulse" />
            Live demo
            <span className="text-muted-2">— {cs.demoCaption}</span>
          </div>
          <div className="rounded-xl border border-border bg-surface/60 overflow-hidden">
            {demo}
          </div>
        </motion.div>

        {/* Impact */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
        >
          <div className="mono-label mb-6">The impact</div>
          <div
            className={`grid grid-cols-2 gap-px bg-border rounded-xl overflow-hidden ${
              cs.metrics.length === 3
                ? "lg:grid-cols-3"
                : "lg:grid-cols-4"
            }`}
          >
            {cs.metrics.map((m, i) => (
              <div
                key={i}
                className="bg-background p-6 sm:p-7 flex flex-col"
              >
                <div className="text-[clamp(2rem,4.5vw,3.4rem)] leading-none tracking-[-0.02em] text-foreground font-medium mb-3">
                  <Counter
                    value={m.value}
                    prefix={m.prefix}
                    suffix={m.suffix}
                    decimals={m.decimals}
                  />
                </div>
                <div className="text-xs sm:text-sm text-muted leading-snug">
                  {m.label}
                </div>
                {m.sub && (
                  <div className="mono-label mt-2 text-muted-2">{m.sub}</div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
