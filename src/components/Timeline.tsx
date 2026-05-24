"use client";

import { motion } from "framer-motion";
import { timeline, coreCompetencies } from "@/lib/content";

export function Timeline() {
  return (
    <section id="timeline" className="relative py-16 sm:py-28 scroll-mt-20">
      <div className="section-divider mb-10 sm:mb-14" aria-hidden />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid sm:grid-cols-[1fr_2fr] gap-10 sm:gap-16 mb-14">
          <div className="mono-label">The arc</div>
          <h2 className="font-sans text-[clamp(1.8rem,3.6vw,2.8rem)] leading-tight tracking-[-0.02em] text-foreground">
            Six years building product across edtech and AI sales tech.
          </h2>
        </div>

        <div className="grid md:grid-cols-[1fr_2fr] gap-10 sm:gap-16">
          {/* Timeline */}
          <div className="relative">
            <div
              className="absolute left-[7px] top-2 bottom-2 w-px bg-border"
              aria-hidden
            />
            <ol className="space-y-8">
              {timeline.map((job, i) => (
                <motion.li
                  key={job.org}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.06,
                    ease: [0.32, 0.72, 0, 1],
                  }}
                  className="relative pl-7"
                >
                  <span
                    className="absolute left-0 top-2 inline-block h-[15px] w-[15px] rounded-full border-2 border-background bg-accent"
                    aria-hidden
                  />
                  <div className="mono-label">{job.dates}</div>
                  <div className="font-sans text-base text-foreground mt-1">
                    {job.org}
                  </div>
                  <div className="text-sm text-muted-2 mt-0.5">{job.role}</div>
                  <div className="text-sm text-muted mt-2 leading-relaxed">
                    {job.impact}
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* Competencies */}
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-10">
            {coreCompetencies.map((c) => (
              <div key={c.label}>
                <div className="mono-label mb-3">{c.label}</div>
                <ul className="flex flex-wrap gap-1.5">
                  {c.items.map((item) => (
                    <li
                      key={item}
                      className="text-xs px-2.5 py-1 rounded-full border border-border bg-surface/40 text-foreground/80"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
