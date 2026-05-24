"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { caseStudies } from "@/lib/content";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [isMac, setIsMac] = useState(true);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform));
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openPalette = () =>
    window.dispatchEvent(new CustomEvent("open-command-palette"));

  return (
    <nav
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "backdrop-blur-xl bg-background/60 border-b border-border"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-6xl flex items-center justify-between px-5 sm:px-8 h-14">
        <a
          href="#top"
          className="font-mono text-xs tracking-widest uppercase text-foreground hover:text-accent transition-colors"
          data-cursor="link"
        >
          SG<span className="text-accent">·</span>PM
        </a>

        <div className="hidden md:flex items-center gap-7">
          {caseStudies.map((cs) => (
            <a
              key={cs.id}
              href={`#${cs.id}`}
              data-cursor="link"
              className="text-xs font-mono uppercase tracking-wider text-muted hover:text-foreground transition-colors"
            >
              {cs.index} {cs.name.split(" ")[0]}
            </a>
          ))}
          <a
            href="#contact"
            data-cursor="link"
            className="text-xs font-mono uppercase tracking-wider text-muted hover:text-foreground transition-colors"
          >
            Contact
          </a>
        </div>

        <button
          type="button"
          onClick={openPalette}
          data-cursor="link"
          aria-label="Open command palette"
          className={cn(
            "flex items-center gap-2 rounded-md border border-border bg-surface/60 px-2.5 py-1.5",
            "text-xs text-muted hover:text-foreground hover:border-muted-2 transition-colors"
          )}
        >
          <Search size={13} />
          <span className="hidden sm:inline">Jump</span>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded bg-surface-2 px-1.5 py-0.5 text-[10px] font-mono">
            {isMac ? "⌘" : "Ctrl"} K
          </kbd>
        </button>
      </div>
    </nav>
  );
}
