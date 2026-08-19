"use client";

import { useEffect, useState } from "react";

/**
 * Hook that returns true once the element has been scrolled into view.
 * Uses IntersectionObserver for performance.
 */
export function useInView<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const [ref, setRef] = useState<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15, ...options }
    );
    observer.observe(ref);
    return () => observer.disconnect();
  }, [ref, options]);

  return { ref: setRef, inView };
}
