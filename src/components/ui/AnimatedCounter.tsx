"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface AnimatedCounterProps {
  value: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  value,
  duration = 2200,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [displayed, setDisplayed] = useState("0");
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isInView) return;

    // Parse: optional leading symbol, digits + optional decimal, optional trailing text
    const match = value.match(/^([£$€+]?)(\d+(?:\.\d+)?)([KMk%+]?.*)$/);
    if (!match) {
      setDisplayed(value);
      return;
    }

    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const hasDecimal = numStr.includes(".");
    const decimals = hasDecimal ? (numStr.split(".")[1]?.length ?? 1) : 0;

    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      const formatted = hasDecimal
        ? current.toFixed(decimals)
        : Math.round(current).toString();

      setDisplayed(`${prefix}${formatted}${suffix}`);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      }
    };

    frameRef.current = requestAnimationFrame(tick);

    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className={className}>
      {displayed}
    </span>
  );
}
