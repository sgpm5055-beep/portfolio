"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/content";
import { ArrowRight, ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-center hero-gradient overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[80vw] h-[60vh] rounded-full blur-[120px] opacity-25"
          style={{ background: "radial-gradient(circle, #5eead4 0%, transparent 60%)" }}
          aria-hidden
        />
      </div>

      <div className="relative mx-auto max-w-6xl w-full px-5 sm:px-8 pt-32 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
          className="mono-label mb-6 flex items-center gap-3"
        >
          <span className="inline-flex h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
          Available · {profile.location}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.05, ease: [0.32, 0.72, 0, 1] }}
          className="font-sans font-medium text-[clamp(2.5rem,7vw,5.5rem)] leading-[1.02] tracking-[-0.03em] text-foreground"
        >
          {profile.name}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.32, 0.72, 0, 1] }}
          className="mt-3 text-[clamp(1.4rem,3.4vw,2.4rem)] leading-tight tracking-tight text-muted max-w-3xl"
        >
          <span className="text-foreground">{profile.title}</span>
          <span className="text-muted">, </span>
          <span className="pull-quote text-foreground/90">
            building AI-native systems
          </span>
          <span className="text-muted"> that ship weekly.</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.32, 0.72, 0, 1] }}
          className="mt-8 max-w-2xl text-base sm:text-lg text-muted leading-relaxed"
        >
          {profile.summary}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.42, ease: [0.32, 0.72, 0, 1] }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a
            href="#hv-bot"
            data-cursor="link"
            className="group inline-flex items-center gap-2 rounded-full bg-accent text-background px-5 py-2.5 text-sm font-medium hover:bg-accent/90 transition-colors"
          >
            See the bets
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>
          <a
            href="#contact"
            data-cursor="link"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-transparent px-5 py-2.5 text-sm text-foreground hover:border-muted-2 transition-colors"
          >
            Get in touch
          </a>
          <a
            href={profile.cvUrl}
            target="_blank"
            rel="noopener"
            data-cursor="link"
            className="inline-flex items-center gap-2 px-3 py-2 text-sm text-muted hover:text-foreground transition-colors"
          >
            Download CV ↗
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 mono-label"
        aria-hidden
      >
        <span>Scroll</span>
        <ArrowDown size={14} className="text-accent animate-bounce" />
      </motion.div>
    </section>
  );
}
