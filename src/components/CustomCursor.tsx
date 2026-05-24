"use client";

import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "link" | "demo";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<CursorMode>("default");
  const [enabled, setEnabled] = useState(false);
  // `hasMoved` stays false until the user actually moves the mouse — prevents
  // the cursor from flashing at (0,0) on initial paint.
  const [hasMoved, setHasMoved] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!isFine || reduceMotion) return;

    setEnabled(true);

    // Refs are not yet populated — the divs only render once `enabled` flips
    // true and React commits. Read them inside the rAF loop instead.
    let dx = 0,
      dy = 0,
      rx = 0,
      ry = 0;
    let rafId = 0;

    const move = (e: MouseEvent) => {
      dx = e.clientX;
      dy = e.clientY;
      // First real mousemove makes the cursor visible. Before then it stays at
      // opacity 0 so it doesn't flash at the origin.
      if (!rx && !ry) {
        rx = dx;
        ry = dy;
      }
      setHasMoved(true);
      setHidden(false);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        '[data-cursor], a, button, [role="button"], input, textarea, select'
      ) as HTMLElement | null;
      const cursorAttr = interactive?.getAttribute("data-cursor");
      if (cursorAttr === "demo") setMode("demo");
      else if (interactive) setMode("link");
      else setMode("default");
    };

    const leave = () => setHidden(true);

    const loop = () => {
      rx += (dx - rx) * 0.18;
      ry += (dy - ry) * 0.18;
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (dot) {
        dot.style.transform = `translate3d(${dx}px, ${dy}px, 0) translate(-50%, -50%)`;
      }
      if (ring) {
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", leave);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", leave);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, []);

  // Apply the cursor-hiding class only after the first mousemove, so the
  // native cursor stays available until our custom one is positioned.
  useEffect(() => {
    if (!enabled) return;
    if (hasMoved) document.documentElement.classList.add("custom-cursor");
    else document.documentElement.classList.remove("custom-cursor");
  }, [enabled, hasMoved]);

  if (!enabled) return null;

  const ringSize =
    mode === "link" ? 44 : mode === "demo" ? 56 : 28;
  const visible = hasMoved && !hidden;
  const ringOpacity = visible ? 1 : 0;
  const dotOpacity = visible ? 1 : 0;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          width: ringSize,
          height: ringSize,
          borderRadius: "50%",
          border:
            mode === "demo"
              ? "1.5px solid var(--accent-2)"
              : "1.5px solid var(--accent)",
          pointerEvents: "none",
          zIndex: 9998,
          opacity: ringOpacity,
          transition:
            "width 200ms var(--ease-out-quart), height 200ms var(--ease-out-quart), border-color 150ms, opacity 200ms",
          mixBlendMode: "difference",
        }}
      />
      <div
        ref={dotRef}
        aria-hidden
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          width: mode === "default" ? 6 : 4,
          height: mode === "default" ? 6 : 4,
          borderRadius: "50%",
          background:
            mode === "demo" ? "var(--accent-2)" : "var(--accent)",
          pointerEvents: "none",
          zIndex: 9999,
          opacity: dotOpacity,
          transition: "background 150ms, opacity 200ms",
        }}
      />
    </>
  );
}
