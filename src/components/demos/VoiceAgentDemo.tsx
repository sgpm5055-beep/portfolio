"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, PhoneOff, Loader2 } from "lucide-react";
import { simulateCall, supportedLanguages, type Turn, type Language } from "@/lib/voiceAgent";

export function VoiceAgentDemo() {
  const [lang, setLang] = useState<Language>(supportedLanguages[0]);
  const [active, setActive] = useState(false);
  const [turnIdx, setTurnIdx] = useState(-1);
  const [latency, setLatency] = useState(0);
  const [thinking, setThinking] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const turns: Turn[] = useMemo(() => simulateCall(lang), [lang]);

  // Cleanup timer on unmount
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const reset = () => {
    if (timer.current) clearTimeout(timer.current);
    setActive(false);
    setTurnIdx(-1);
    setThinking(false);
  };

  const start = () => {
    reset();
    setActive(true);
    advance(0);
  };

  const advance = (i: number) => {
    if (i >= turns.length) {
      setActive(false);
      setThinking(false);
      return;
    }
    const turn = turns[i];
    if (turn.speaker === "bot") {
      setThinking(true);
      // Show filler "acknowledgement" delay = latency masking
      const lat = turn.latencyMs ?? 700;
      setLatency(lat);
      timer.current = setTimeout(() => {
        setThinking(false);
        setTurnIdx(i);
        timer.current = setTimeout(() => advance(i + 1), 1100);
      }, lat);
    } else {
      setTurnIdx(i);
      timer.current = setTimeout(() => advance(i + 1), 900);
    }
  };

  return (
    <div className="grid lg:grid-cols-[1fr_1.2fr]">
      {/* Architecture / waveform */}
      <div className="p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-border bg-surface-2/40 flex flex-col">
        <div className="mono-label mb-3">Dual-bot architecture</div>

        {/* User track */}
        <Track
          label="Caller"
          active={active && turns[turnIdx]?.speaker === "user"}
          color="#a1a1a6"
        />

        {/* Thinking + filler indicator */}
        <div className="my-5 grid grid-cols-2 gap-3">
          <Lane
            label="Filler LLM"
            sub="masks latency"
            active={thinking}
            color="var(--accent-2)"
          />
          <Lane
            label="Thinking LLM"
            sub="reasons + generates"
            active={thinking}
            delay
            color="var(--accent)"
          />
        </div>

        {/* Bot track */}
        <Track
          label="Bot"
          active={active && turns[turnIdx]?.speaker === "bot"}
          color="#5eead4"
        />

        <div className="mt-6 grid grid-cols-3 gap-3">
          <Tile label="Latency" value={active ? `${(latency / 1000).toFixed(2)}s` : "—"} highlight />
          <Tile label="Languages" value="22" />
          <Tile label="Memory" value="Graph" />
        </div>

        <div className="mt-6 flex gap-2">
          <button
            type="button"
            onClick={active ? reset : start}
            data-cursor="link"
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              active
                ? "bg-danger/10 text-danger border border-danger/40"
                : "bg-accent text-background hover:bg-accent/90"
            }`}
          >
            {active ? <PhoneOff size={14} /> : <Phone size={14} />}
            {active ? "End call" : "Start call"}
          </button>
          {active && thinking && (
            <span className="inline-flex items-center gap-2 text-xs text-muted font-mono">
              <Loader2 size={12} className="animate-spin" />
              Thinking…
            </span>
          )}
        </div>
      </div>

      {/* Transcript */}
      <div className="p-6 sm:p-8 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <div className="mono-label">Live transcript</div>
          <select
            value={lang.code}
            onChange={(e) => {
              const l = supportedLanguages.find((x) => x.code === e.target.value);
              if (l) {
                setLang(l);
                reset();
              }
            }}
            data-cursor="link"
            aria-label="Choose language"
            className="bg-surface border border-border rounded-md px-2 py-1 text-xs font-mono text-foreground"
          >
            {supportedLanguages.map((l) => (
              <option key={l.code} value={l.code}>
                {l.code.toUpperCase()} · {l.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1 min-h-[280px] space-y-2 max-h-[360px] overflow-y-auto pr-1">
          {turnIdx === -1 && (
            <div className="text-sm text-muted-2 italic">
              Press "Start call" to begin the simulated call.
            </div>
          )}
          <AnimatePresence initial={false}>
            {turns.slice(0, turnIdx + 1).map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex gap-3 text-sm leading-relaxed ${
                  t.speaker === "bot" ? "text-foreground" : "text-muted"
                }`}
              >
                <span className="mono-label shrink-0 w-10 pt-0.5">
                  {t.speaker === "bot" ? "BOT" : "USER"}
                </span>
                <span>{t.text}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-5 pt-4 border-t border-border mono-label flex items-center justify-between">
          <span>v1: stubbed adapter</span>
          <span className="text-muted-2">→ wire `lib/voiceAgent.ts`</span>
        </div>
      </div>
    </div>
  );
}

function Track({
  label,
  active,
  color,
}: {
  label: string;
  active: boolean;
  color: string;
}) {
  // Render 32 bars
  const bars = 36;
  return (
    <div>
      <div className="mono-label mb-1.5 flex items-center justify-between">
        <span>{label}</span>
        <span className={active ? "text-accent" : "text-muted-2"}>
          {active ? "●" : "○"}
        </span>
      </div>
      <div className="flex items-end gap-[2px] h-12">
        {Array.from({ length: bars }).map((_, i) => (
          <Bar key={i} idx={i} active={active} color={color} />
        ))}
      </div>
    </div>
  );
}

function Bar({
  idx,
  active,
  color,
}: {
  idx: number;
  active: boolean;
  color: string;
}) {
  // Pseudo-random but stable per-bar baseline; CSS keyframe drives the wiggle.
  const baseHeight = 20 + Math.abs(Math.sin(idx * 0.9)) * 70;
  const duration = 0.5 + (idx % 6) * 0.07;
  const delay = (idx % 8) * 60;
  return (
    <span
      className="w-[3px] rounded-full"
      style={{
        height: active ? `${baseHeight}%` : "10%",
        background: active ? color : "#26262b",
        animationName: active ? "bar-pulse" : "none",
        animationDuration: `${duration}s`,
        animationDelay: `${delay}ms`,
        animationTimingFunction: "ease-in-out",
        animationIterationCount: "infinite",
        animationDirection: "alternate",
        opacity: active ? 1 : 0.6,
        transformOrigin: "bottom",
      }}
    />
  );
}

function Lane({
  label,
  sub,
  active,
  color,
  delay,
}: {
  label: string;
  sub: string;
  active: boolean;
  color: string;
  delay?: boolean;
}) {
  return (
    <div
      className="rounded-md border border-border bg-background/40 px-3 py-2"
      style={{
        boxShadow: active
          ? `inset 0 0 0 1px ${color}, 0 0 12px ${color}55`
          : "none",
        transition: "box-shadow 200ms",
        animationDelay: delay ? "200ms" : "0ms",
      }}
    >
      <div className="text-[11px] font-mono uppercase tracking-wider text-foreground">
        {label}
      </div>
      <div className="mono-label text-muted-2">{sub}</div>
    </div>
  );
}

function Tile({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="rounded-md border border-border bg-background/40 px-3 py-2">
      <div className="mono-label">{label}</div>
      <div
        className={`font-mono text-sm tabular-nums ${
          highlight ? "text-accent" : "text-foreground"
        }`}
      >
        {value}
      </div>
    </div>
  );
}
