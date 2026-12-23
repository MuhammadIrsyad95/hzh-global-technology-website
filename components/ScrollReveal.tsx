"use client";

import { useEffect } from "react";

/**
 * Fades [data-reveal] elements in as they are scrolled to. Only elements still below the fold are
 * hidden, so nothing flashes on load and the page is complete without JavaScript.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const waiting = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          (target as HTMLElement).dataset.reveal = "in";
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    for (const element of waiting) {
      element.dataset.reveal = "pending";
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of waiting) element.dataset.reveal = "";
    };
  }, []);

  return null;
}
