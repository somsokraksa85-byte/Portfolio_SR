"use client";

import { setDark, useIsDark } from "@/lib/theme";

/** Fixed light/dark switch. The new theme opens as a circle from the button. */
export default function ThemeToggle() {
  const dark = useIsDark();

  function toggle(button: HTMLButtonElement) {
    const next = !dark;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !document.startViewTransition) {
      setDark(next);
      return;
    }
    const box = button.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty("--theme-x", `${box.left + box.width / 2}px`);
    root.style.setProperty("--theme-y", `${box.top + box.height / 2}px`);
    document.startViewTransition(() => setDark(next));
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      onClick={(e) => toggle(e.currentTarget)}
      className="group fixed bottom-5 right-5 z-40 grid size-12 cursor-pointer place-items-center rounded-full bg-zinc-900 text-white shadow-lg shadow-black/25 ring-1 ring-white/20 transition-transform duration-300 hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-500 motion-reduce:transition-none sm:bottom-7 sm:right-7 sm:size-14 dark:bg-white dark:text-zinc-900"
    >
      {/* Shows what a click switches to: moon in light mode, sun in dark mode. */}
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="col-start-1 row-start-1 size-6 fill-current transition duration-500 motion-reduce:transition-none dark:rotate-90 dark:scale-0 dark:opacity-0"
      >
        <path d="M20.5 14.6A8.7 8.7 0 0 1 9.4 3.5a.6.6 0 0 0-.8-.7 9.7 9.7 0 1 0 12.6 12.6.6.6 0 0 0-.7-.8Z" />
      </svg>
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="col-start-1 row-start-1 size-7 -rotate-90 scale-0 fill-none stroke-current stroke-2 opacity-0 transition duration-500 motion-reduce:transition-none dark:rotate-0 dark:scale-100 dark:opacity-100"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="4.2" className="fill-current" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
    </button>
  );
}
