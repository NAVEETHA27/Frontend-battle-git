"use client";

import { useState, useEffect, useRef, useCallback } from "react";

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function useCounter(
  target: number,
  duration = 1600,
  decimals = 0
): { value: string; ref: React.RefObject<HTMLElement | null> } {
  const [value, setValue] = useState("0");
  const ref = useRef<HTMLElement>(null);
  const animRef = useRef<number | null>(null);
  const hasStarted = useRef(false);

  const startAnimation = useCallback(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;

    let startTime: number | null = null;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = easeOutCubic(progress);
      const current = eased * target;
      setValue(
        decimals > 0
          ? current.toFixed(decimals)
          : Math.round(current).toLocaleString()
      );
      if (progress < 1) {
        animRef.current = requestAnimationFrame(step);
      } else {
        setValue(
          decimals > 0 ? target.toFixed(decimals) : target.toLocaleString()
        );
      }
    };
    animRef.current = requestAnimationFrame(step);
  }, [target, duration, decimals]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setValue(decimals > 0 ? target.toFixed(decimals) : target.toLocaleString());
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) startAnimation();
        });
      },
      { threshold: 0.5 }
    );

    const el = ref.current;
    if (el) observer.observe(el);
    return () => {
      observer.disconnect();
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [startAnimation, target, decimals]);

  return { value, ref };
}
