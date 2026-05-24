"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Play, Pause, RotateCcw } from "lucide-react";

type Turn = { speaker: "agent" | "lead"; text: string; deltas: Partial<Record<string, number>> };

// Simulated call. Each turn nudges a subset of the 26 parameters.
const transcript: Turn[] = [
  { speaker: "agent", text: "Hi, this is Sneha from Hero. Got a minute?", deltas: { rapport: 0.4, opening: 0.5 } },
  { speaker: "lead", text: "Yeah, what's this about?", deltas: { engagement: 0.3 } },
  { speaker: "agent", text: "I saw you looked at our doctorate program last week. Curious what drew you in?", deltas: { discovery: 0.5, personalization: 0.4 } },
  { speaker: "lead", text: "I'm thinking about a career switch into research.", deltas: { intent: 0.6, urgency: 0.3, fit: 0.5 } },
  { speaker: "agent", text: "Makes sense. What's the biggest thing slowing the decision?", deltas: { discovery: 0.6, objectionHandling: 0.4 } },
  { speaker: "lead", text: "Honestly the fees feel steep.", deltas: { objection: 0.7, priceSignal: 0.6 } },
  { speaker: "agent", text: "Fair. We have a 24-month no-cost EMI plan that brings it to under ₹15K a month.", deltas: { objectionHandling: 0.7, valueAnchor: 0.6, clarity: 0.5 } },
  { speaker: "lead", text: "That's actually reasonable. Can you send the breakdown?", deltas: { commitment: 0.7, ctaResponse: 0.6, intent: 0.8 } },
  { speaker: "agent", text: "Sending now. I'll also block a 15-min slot tomorrow at 6pm for any follow-ups.", deltas: { ctaPush: 0.7, nextStep: 0.8, momentum: 0.6 } },
  { speaker: "lead", text: "Works. Talk then.", deltas: { commitment: 0.9, closeProbability: 0.85 } },
];

// 26 scoring parameters
const PARAMS = [
  "opening", "rapport", "discovery", "engagement", "personalization",
  "intent", "urgency", "fit", "objection", "objectionHandling",
  "priceSignal", "valueAnchor", "clarity", "commitment", "ctaResponse",
  "ctaPush", "nextStep", "momentum", "closeProbability", "tone",
  "pace", "listening", "qualification", "summary", "followUp", "compliance",
];

const COST_BEFORE = 38;
const COST_AFTER = 11.4; // 70% reduction

export function InsightARCScorer() {
  const [step, setStep] = useState(-1); // -1 = not started
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduce = useReducedMotion();

  // Compute scores up to current step
  const scores = useMemo(() => {
    const acc: Record<string, number> = {};
    PARAMS.forEach((p) => (acc[p] = 0.05));
    for (let i = 0; i <= step; i++) {
      const t = transcript[i];
      if (!t) break;
      for (const [k, v] of Object.entries(t.deltas)) {
        acc[k] = Math.min(1, (acc[k] ?? 0.05) + (v ?? 0));
      }
    }
    return acc;
  }, [step]);

  const overallScore = useMemo(() => {
    const sum = Object.values(scores).reduce((a, b) => a + b, 0);
    return sum / PARAMS.length;
  }, [scores]);

  const heat: "Hot" | "Warm" | "Cold" =
    overallScore > 0.55 ? "Hot" : overallScore > 0.3 ? "Warm" : "Cold";

  // Drive the playback
  useEffect(() => {
    if (!playing) return;
    if (step >= transcript.length - 1) {
      setPlaying(false);
      return;
    }
    const delay = reduce ? 400 : 1300;
    timer.current = setTimeout(() => setStep((s) => s + 1), delay);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [playing, step, reduce]);

  const togglePlay = () => {
    if (step === -1) setStep(0);
    setPlaying((p) => !p);
  };
  const reset = () => {
    setPlaying(false);
    setStep(-1);
  };

  const progress = Math.max(0, (step + 1) / transcript.length);
  const cost = COST_BEFORE - (COST_BEFORE - COST_AFTER) * progress;

  return (
    <div className="grid lg:grid-cols-[1.1fr_1fr]">
      {/* Transcript */}
      <div className="p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-border bg-surface-2/40 min-h-[420px]">
        <div className="flex items-center justify-between mb-5">
          <div className="mono-label flex items-center gap-2">
            <span
              className={`inline-block h-2 w-2 rounded-full ${
                playing ? "bg-accent animate-pulse" : "bg-muted-2"
              }`}
            />
            Live call
            <span className="text-muted-2">
              · {Math.min(step + 1, transcript.length)}/{transcript.length}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              data-cursor="link"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs hover:border-accent transition-colors"
            >
              {playing ? <Pause size={12} /> : <Play size={12} />}
              {playing ? "Pause" : step === -1 ? "Play" : "Resume"}
            </button>
            <button
              type="button"
              onClick={reset}
              data-cursor="link"
              aria-label="Reset"
              className="inline-flex items-center rounded-full border border-border bg-surface p-1.5 hover:border-accent transition-colors"
            >
              <RotateCcw size={12} />
            </button>
          </div>
        </div>

        <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
          {step === -1 && (
            <div className="text-sm text-muted-2 italic">
              Press play to start the call.
            </div>
          )}
          {transcript.slice(0, step + 1).map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex gap-3 text-sm ${
                t.speaker === "agent" ? "text-foreground" : "text-muted"
              }`}
            >
              <span className="mono-label shrink-0 w-12 pt-1">
                {t.speaker === "agent" ? "AGT" : "LEAD"}
              </span>
              <span className="leading-relaxed">{t.text}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Scoring panel */}
      <div className="p-6 sm:p-8 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div className="mono-label">26-parameter signal model</div>
          <HeatBadge heat={heat} />
        </div>

        {/* Param dots grid */}
        <div className="grid grid-cols-6 sm:grid-cols-7 gap-1.5">
          {PARAMS.map((p) => {
            const v = scores[p] ?? 0;
            const filled = v > 0.4;
            const partial = v > 0.15 && v <= 0.4;
            return (
              <div
                key={p}
                title={`${p}: ${(v * 100).toFixed(0)}%`}
                className={`aspect-square rounded-sm transition-colors duration-500 ${
                  filled
                    ? "bg-accent"
                    : partial
                    ? "bg-accent/40"
                    : "bg-border"
                }`}
                aria-label={`${p} score ${(v * 100).toFixed(0)} percent`}
              />
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Mini
            label="Overall score"
            value={`${(overallScore * 100).toFixed(0)}`}
            suffix="/100"
          />
          <Mini
            label="Cost per call"
            value={`₹${cost.toFixed(1)}`}
            sub={`from ₹${COST_BEFORE} → ₹${COST_AFTER}`}
          />
        </div>

        <div className="mt-auto rounded-lg border border-border bg-surface-2/40 p-4">
          <div className="mono-label mb-1">Operator signal</div>
          <p className="text-sm text-foreground/85 leading-relaxed">
            {heat === "Hot"
              ? "Hot lead. 12× purchase likelihood. Route to senior counsellor now."
              : heat === "Warm"
              ? "Engagement positive. Continue nurturing — schedule follow-up."
              : "Insufficient signal. Continue call."}
          </p>
        </div>
      </div>
    </div>
  );
}

function HeatBadge({ heat }: { heat: "Hot" | "Warm" | "Cold" }) {
  const map = {
    Hot: "bg-accent-warm/15 text-accent-warm border-accent-warm/40",
    Warm: "bg-accent-2/15 text-accent-2 border-accent-2/40",
    Cold: "bg-border text-muted-2 border-border",
  } as const;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-xs uppercase tracking-wider ${map[heat]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" /> {heat}
    </span>
  );
}

function Mini({
  label,
  value,
  suffix,
  sub,
}: {
  label: string;
  value: string;
  suffix?: string;
  sub?: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-surface-2/40 p-3">
      <div className="mono-label mb-1">{label}</div>
      <div className="text-2xl text-foreground font-medium tabular-nums">
        {value}
        {suffix && <span className="text-sm text-muted ml-0.5">{suffix}</span>}
      </div>
      {sub && <div className="mono-label text-muted-2 mt-1">{sub}</div>}
    </div>
  );
}
