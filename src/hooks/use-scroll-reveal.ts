import { useEffect } from "react";

/**
 * Animates elements marked with `data-reveal` the first time they scroll into view.
 * Anything already on screen is left alone, and so is everyone who prefers reduced motion.
 */
export function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const waiting = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove("is-waiting");
          observer.unobserve(entry.target);
        }
      },
      // The tall top margin also reveals items skipped over by a jump down the page
      { rootMargin: "100000px 0px -12% 0px" },
    );
    for (const el of waiting) {
      el.classList.add("is-waiting");
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      for (const el of waiting) el.classList.remove("is-waiting");
    };
  }, []);
}
