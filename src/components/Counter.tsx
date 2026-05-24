"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate, useMotionValue, useReducedMotion } from "framer-motion";
import { formatNumber } from "@/lib/utils";

type Props = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
};

export function Counter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 1.6,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const motionValue = useMotionValue(0);
  const [display, setDisplay] = useState(
    formatNumber(0, { prefix, suffix, decimals })
  );
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(formatNumber(value, { prefix, suffix, decimals }));
      return;
    }
    const controls = animate(motionValue, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplay(formatNumber(latest, { prefix, suffix, decimals }));
      },
    });
    return () => controls.stop();
  }, [inView, value, prefix, suffix, decimals, duration, motionValue, reduce]);

  return (
    <span ref={ref} className="font-sans tabular-nums">
      {display}
    </span>
  );
}
