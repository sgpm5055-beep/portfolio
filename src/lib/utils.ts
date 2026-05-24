import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(
  n: number,
  opts: { prefix?: string; suffix?: string; decimals?: number } = {}
) {
  const { prefix = "", suffix = "", decimals = 0 } = opts;
  const fixed = n.toFixed(decimals);
  // Add thousands separators for >= 1000 (no decimals)
  const withCommas =
    decimals === 0
      ? Number(fixed).toLocaleString("en-US")
      : fixed.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${prefix}${withCommas}${suffix}`;
}
