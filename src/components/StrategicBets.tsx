"use client";

import { motion } from "framer-motion";
import { strategicBets } from "@/lib/content";

export function StrategicBets() {
  return (
    <section id="bets" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-16 grid sm:grid-cols-[1fr_2fr] gap-10 sm:gap-16">
          <div className="mono-label">The thesis</div>
          <div>
            <h2 className="font-sans text-[clamp(1.8rem,3.6vw,2.8rem)] leading-tight tracking-[-0.02em] text-foreground">
              Every project starts with the{" "}
              <span className="pull-quote text-accent">bet</span>
              <span className="text-muted">, then the constraint that justified it.</span>
            </h2>
            <p className="mt-5 text-muted max-w-2xl leading-relaxed">
              Three calls that defined the last 18 months. Each picked an
              asymmetric option, sized the downside, and shipped against the
              upside.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-5">
          {strategicBets.map((bet, i) => (
            <motion.div
              key={bet.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.32, 0.72, 0, 1],
              }}
              className="group relative rounded-lg border border-border bg-surface/40 p-6 hover:border-muted-2 hover:bg-surface/80 transition-colors"
              data-cursor="link"
            >
              <div className="mono-label mb-6 flex items-center justify-between">
                <span>{bet.label}</span>
                <span className="text-accent">●</span>
              </div>
              <h3 className="pull-quote text-2xl sm:text-3xl text-foreground leading-[1.1] mb-4">
                {bet.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed mb-6">
                {bet.body}
              </p>
              <div className="pt-5 border-t border-border">
                <div className="mono-label mb-1">Proof</div>
                <div className="font-mono text-sm text-accent">{bet.proof}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
