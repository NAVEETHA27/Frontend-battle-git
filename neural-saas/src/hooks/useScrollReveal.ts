"use client";

import { useEffect, useRef, useCallback } from "react";

interface UseScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

export function useScrollReveal(options: UseScrollRevealOptions = {}) {
  const { threshold = 0.1, rootMargin = "0px 0px -60px 0px", once = true } =
    options;

  const observerRef = useRef<IntersectionObserver | null>(null);

  const observe = useCallback(
    (elements: NodeListOf<Element> | Element[]) => {
      if (typeof window === "undefined") return;

      // Respect prefers-reduced-motion
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) {
        elements.forEach((el) => el.classList.add("visible"));
        return;
      }

      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              if (once) observerRef.current?.unobserve(entry.target);
            } else if (!once) {
              entry.target.classList.remove("visible");
            }
          });
        },
        { threshold, rootMargin }
      );

      elements.forEach((el) => observerRef.current?.observe(el));
    },
    [threshold, rootMargin, once]
  );

  useEffect(() => {
    return () => observerRef.current?.disconnect();
  }, []);

  return observe;
}

export function useRevealOnMount() {
  const ref = useRef<HTMLDivElement>(null);
  const observe = useScrollReveal();

  useEffect(() => {
    if (!ref.current) return;
    const items = ref.current.querySelectorAll(".reveal, .reveal-left, .reveal-scale");
    observe(items);
  }, [observe]);

  return ref;
}
