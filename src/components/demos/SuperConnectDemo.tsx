"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";

// Slider position: 0 = 24h (incumbent CRM), 1 = instant (HiPrLAP)
// Linearly interpolate metrics between the two end states.
const before = { latencyHours: 24, sameDay: 0, dropout: 20.33, callSync: 22, recording: 60 };
const after = { latencyHours: 0, sameDay: 42, dropout: 9.82, callSync: 4.5, recording: 97 };

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function formatLatency(hours: number) {
  if (hours < 0.05) return "instant";
  if (hours < 1) return `${Math.round(hours * 60)} min`;
  return `${hours.toFixed(1)} h`;
}

export function SuperConnectDemo() {
  const [t, setT] = useState(0);

  const latency = lerp(before.latencyHours, after.latencyHours, t);
  const sameDay = lerp(before.sameDay, after.sameDay, t);
  const dropout = lerp(before.dropout, after.dropout, t);
  const callSync = lerp(before.callSync, after.callSync, t);
  const recording = lerp(before.recording, after.recording, t);

  return (
    <div className="grid lg:grid-cols-[1.2fr_1fr]">
      {/* Slider panel */}
      <div className="p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-border bg-surface-2/40">
        <div className="mono-label mb-2">Drag to compare</div>
        <h3 className="text-foreground text-lg mb-1">
          Lead allocation latency
        </h3>
        <div className="text-sm text-muted mb-8">
          Incumbent CRM → HiPrLAP allocation engine
        </div>

        <div className="relative">
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={t * 100}
            onChange={(e) => setT(Number(e.target.value) / 100)}
            aria-label="Lead allocation latency"
            data-cursor="link"
            className="w-full appearance-none bg-transparent cursor-pointer
              [&::-webkit-slider-runnable-track]:h-1
              [&::-webkit-slider-runnable-track]:rounded-full
              [&::-webkit-slider-runnable-track]:bg-border
              [&::-webkit-slider-thumb]:appearance-none
              [&::-webkit-slider-thumb]:h-6
              [&::-webkit-slider-thumb]:w-6
              [&::-webkit-slider-thumb]:-mt-2.5
              [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:bg-accent
              [&::-webkit-slider-thumb]:border-4
              [&::-webkit-slider-thumb]:border-background
              [&::-webkit-slider-thumb]:shadow-lg
              [&::-moz-range-thumb]:h-6
              [&::-moz-range-thumb]:w-6
              [&::-moz-range-thumb]:rounded-full
              [&::-moz-range-thumb]:bg-accent
              [&::-moz-range-thumb]:border-4
              [&::-moz-range-thumb]:border-background
              [&::-moz-range-track]:h-1
              [&::-moz-range-track]:rounded-full
              [&::-moz-range-track]:bg-border"
          />
          <div className="absolute -bottom-7 left-0 mono-label">24 h</div>
          <div className="absolute -bottom-7 right-0 mono-label text-accent">
            instant
          </div>
        </div>

        <div className="mt-16 inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 border border-border">
          <Zap size={13} className="text-accent" />
          <span className="font-mono text-xs text-foreground">
            Current latency:{" "}
            <span className="text-accent">{formatLatency(latency)}</span>
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <Stat
            label="Call sync (min)"
            value={callSync.toFixed(1)}
            note="from 22 → 4.5"
            invert
            progress={(before.callSync - callSync) / (before.callSync - after.callSync)}
          />
          <Stat
            label="Recording %"
            value={recording.toFixed(0)}
            note="from 60 → 97"
            progress={(recording - before.recording) / (after.recording - before.recording)}
          />
        </div>
      </div>

      {/* Outcome panel */}
      <div className="p-6 sm:p-8 flex flex-col gap-6">
        <div className="mono-label">Live outcome</div>

        <BigStat
          label="Same-day counseling"
          value={sameDay}
          decimals={0}
          suffix="%"
          accent="accent"
        />
        <BigStat
          label="Dropout"
          value={dropout}
          decimals={2}
          suffix="%"
          accent="warm"
          inverted
        />

        <div className="mt-auto pt-4 border-t border-border">
          <div className="mono-label mb-2">Reading</div>
          <p className="text-sm text-foreground/80 leading-relaxed">
            Drag right. As latency collapses, same-day counseling climbs from
            zero to 42%. Dropout falls from 20.33% to 9.82% — over half the
            funnel leak, gone.
          </p>
        </div>
      </div>
    </div>
  );
}

function BigStat({
  label,
  value,
  decimals,
  suffix,
  accent,
  inverted,
}: {
  label: string;
  value: number;
  decimals: number;
  suffix?: string;
  accent: "accent" | "warm";
  inverted?: boolean;
}) {
  const color = accent === "accent" ? "text-accent" : "text-accent-warm";
  return (
    <div>
      <div className="mono-label mb-2">{label}</div>
      <div className="flex items-baseline gap-2 mb-2">
        <span className={`text-4xl sm:text-5xl tracking-[-0.02em] tabular-nums ${color}`}>
          {value.toFixed(decimals)}
          <span className="text-2xl ml-0.5">{suffix}</span>
        </span>
        {inverted && (
          <span className="text-xs text-muted-2 font-mono">↓ better</span>
        )}
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  note,
  progress,
  invert,
}: {
  label: string;
  value: string;
  note: string;
  progress: number;
  invert?: boolean;
}) {
  const pct = Math.max(0, Math.min(1, progress)) * 100;
  return (
    <div>
      <div className="mono-label mb-1">{label}</div>
      <div className="text-foreground text-lg font-mono tabular-nums">
        {value}
      </div>
      <div className="mono-label text-muted-2 mt-0.5">{note}</div>
      <div className="mt-2 h-1 rounded-full bg-border overflow-hidden">
        <motion.div
          className={invert ? "h-full bg-accent-warm" : "h-full bg-accent"}
          style={{ width: `${pct}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>
    </div>
  );
}
