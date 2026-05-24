"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import {
  Mail,
  Download,
  ArrowRight,
  Search,
  Briefcase,
  Sparkles,
} from "lucide-react";

const Linkedin = ({ size = 14 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
  >
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
  </svg>
);
import { profile, caseStudies } from "@/lib/content";
import { cn } from "@/lib/utils";

declare global {
  interface WindowEventMap {
    "open-command-palette": CustomEvent;
  }
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  const jump = (id: string) => {
    setOpen(false);
    requestAnimationFrame(() => {
      const el = document.querySelector(id);
      if (el) (el as HTMLElement).scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      // noop
    }
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <button
        type="button"
        aria-label="Close command palette"
        onClick={() => setOpen(false)}
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
      />

      <Command
        label="Command Menu"
        className={cn(
          "relative w-full max-w-xl rounded-xl border border-border bg-surface shadow-2xl",
          "overflow-hidden"
        )}
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search size={16} className="text-muted-2" aria-hidden />
          <Command.Input
            placeholder="Jump anywhere, copy email, download CV…"
            className="flex-1 bg-transparent text-foreground placeholder:text-muted-2 outline-none text-sm"
            autoFocus
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 rounded border border-border bg-surface-2 px-1.5 py-0.5 text-[10px] font-mono text-muted">
            ESC
          </kbd>
        </div>

        <Command.List className="max-h-[400px] overflow-y-auto p-2">
          <Command.Empty className="px-3 py-6 text-center text-sm text-muted-2">
            No results.
          </Command.Empty>

          <Command.Group heading="Case studies" className="px-1 py-1 text-[11px] font-mono uppercase tracking-wider text-muted-2">
            {caseStudies.map((cs) => (
              <PaletteItem
                key={cs.id}
                onSelect={() => jump(`#${cs.id}`)}
                icon={<Briefcase size={14} />}
                label={cs.name}
                sub={cs.oneLiner}
              />
            ))}
          </Command.Group>

          <Command.Group heading="Sections" className="px-1 py-1 text-[11px] font-mono uppercase tracking-wider text-muted-2">
            <PaletteItem
              onSelect={() => jump("#top")}
              icon={<ArrowRight size={14} />}
              label="Top"
            />
            <PaletteItem
              onSelect={() => jump("#bets")}
              icon={<Sparkles size={14} />}
              label="Strategic Bets"
            />
            <PaletteItem
              onSelect={() => jump("#timeline")}
              icon={<ArrowRight size={14} />}
              label="Career Timeline"
            />
            <PaletteItem
              onSelect={() => jump("#contact")}
              icon={<ArrowRight size={14} />}
              label="Contact"
            />
          </Command.Group>

          <Command.Group heading="Actions" className="px-1 py-1 text-[11px] font-mono uppercase tracking-wider text-muted-2">
            <PaletteItem
              onSelect={copyEmail}
              icon={<Mail size={14} />}
              label="Copy email"
              sub={profile.email}
            />
            <PaletteItem
              onSelect={() => {
                window.open(profile.linkedin, "_blank", "noopener");
                setOpen(false);
              }}
              icon={<Linkedin size={14} />}
              label="Open LinkedIn"
              sub={profile.linkedinHandle}
            />
            <PaletteItem
              onSelect={() => {
                window.open(profile.cvUrl, "_blank", "noopener");
                setOpen(false);
              }}
              icon={<Download size={14} />}
              label="Download CV (PDF)"
            />
          </Command.Group>
        </Command.List>
      </Command>
    </div>
  );
}

function PaletteItem({
  onSelect,
  icon,
  label,
  sub,
}: {
  onSelect: () => void;
  icon: React.ReactNode;
  label: string;
  sub?: string;
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      className={cn(
        "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-foreground cursor-pointer",
        "data-[selected=true]:bg-surface-2 data-[selected=true]:text-foreground"
      )}
    >
      <span className="text-muted">{icon}</span>
      <span className="flex-1 normal-case tracking-normal font-sans text-foreground">
        {label}
      </span>
      {sub && (
        <span className="hidden sm:inline text-[11px] font-mono text-muted-2 normal-case tracking-normal">
          {sub}
        </span>
      )}
    </Command.Item>
  );
}
