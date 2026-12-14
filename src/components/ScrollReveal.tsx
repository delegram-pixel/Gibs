"use client";

import type { ReactNode } from "react";

// A callback ref also observes cards that return after a guest-count filter changes.
export function revealOnEntry(element: HTMLElement | null) {
  if (!element || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      element.classList.add("in-view");
      observer.disconnect();
    }
  });
  observer.observe(element);
  return () => observer.disconnect();
}

export function ScrollReveal({ className, children }: { className: string; children: ReactNode }) {
  return <div ref={revealOnEntry} className={className}>{children}</div>;
}
