"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Download, Check, Copy } from "lucide-react";

const Linkedin = ({ size = 16, className }: { size?: number; className?: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden
  >
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
  </svg>
);
import { profile } from "@/lib/content";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="relative py-16 sm:py-28 scroll-mt-20">
      <div className="section-divider mb-10 sm:mb-14" aria-hidden />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid sm:grid-cols-[1fr_2fr] gap-10 sm:gap-16">
          <div className="mono-label">The handoff</div>
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
              className="font-sans text-[clamp(2rem,5vw,3.6rem)] leading-[1.05] tracking-[-0.02em] text-foreground"
            >
              Let's make the{" "}
              <span className="pull-quote text-accent">next bet</span>{" "}
              together.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
              className="mt-5 text-muted text-base sm:text-lg max-w-2xl leading-relaxed"
            >
              Open to senior product roles building AI-native systems with
              clear strategic upside. I respond within a day.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.32, 0.72, 0, 1] }}
              className="mt-10 grid sm:grid-cols-2 gap-3 max-w-2xl"
            >
              <button
                type="button"
                onClick={copyEmail}
                data-cursor="link"
                className="group flex items-center justify-between gap-4 rounded-lg border border-border bg-surface/60 px-5 py-4 text-left hover:border-accent transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail size={16} className="text-accent shrink-0" />
                  <div className="min-w-0">
                    <div className="mono-label">Email</div>
                    <div className="text-sm text-foreground truncate">
                      {profile.email}
                    </div>
                  </div>
                </div>
                {copied ? (
                  <Check size={16} className="text-accent" />
                ) : (
                  <Copy
                    size={14}
                    className="text-muted-2 group-hover:text-foreground transition-colors"
                  />
                )}
              </button>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener"
                data-cursor="link"
                className="flex items-center justify-between gap-4 rounded-lg border border-border bg-surface/60 px-5 py-4 hover:border-accent transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Linkedin size={16} className="text-accent shrink-0" />
                  <div className="min-w-0">
                    <div className="mono-label">LinkedIn</div>
                    <div className="text-sm text-foreground truncate">
                      {profile.linkedinHandle}
                    </div>
                  </div>
                </div>
                <span className="text-muted-2">↗</span>
              </a>

              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener"
                data-cursor="link"
                className="flex items-center justify-between gap-4 rounded-lg border border-border bg-surface/60 px-5 py-4 hover:border-accent transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Download size={16} className="text-accent shrink-0" />
                  <div className="min-w-0">
                    <div className="mono-label">Download</div>
                    <div className="text-sm text-foreground truncate">
                      CV (PDF)
                    </div>
                  </div>
                </div>
                <span className="text-muted-2">↗</span>
              </a>

              <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-surface/60 px-5 py-4">
                <div className="flex items-center gap-3 min-w-0">
                  <MapPin size={16} className="text-accent shrink-0" />
                  <div className="min-w-0">
                    <div className="mono-label">Based in</div>
                    <div className="text-sm text-foreground truncate">
                      {profile.location}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
