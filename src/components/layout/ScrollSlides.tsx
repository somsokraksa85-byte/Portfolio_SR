"use client";

import { useEffect } from "react";

/*
 * Marks every .fade-scroll element as "in", "above" or "below" the screen.
 * The CSS transitions in globals.css do the moving, so the glide stays smooth
 * no matter how the visitor scrolls.
 */
export default function ScrollSlides() {
  useEffect(() => {
    // Sections are stacked and tall on small screens, so wait until more shows.
    const small = matchMedia("(width < 64rem)").matches;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const above = e.boundingClientRect.top < window.innerHeight / 2;
          (e.target as HTMLElement).dataset.slide = e.isIntersecting
            ? "in"
            : above
              ? "above"
              : "below";
        }
      },
      { rootMargin: small ? "-10% 0px -28% 0px" : "-10% 0px -10% 0px" },
    );
    document.querySelectorAll(".fade-scroll").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
