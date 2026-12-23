"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const links = site.nav.filter((l) => l.href !== "#contact");

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Fade out on the way down, fade back in on the way up.
  useEffect(() => {
    let last = window.scrollY;
    function onScroll() {
      const y = Math.max(0, window.scrollY);
      if (y < 80) setHidden(false);
      else if (Math.abs(y - last) < 6) return; // ignore tiny jitters
      else setHidden(y > last);
      last = y;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-4 z-30 flex justify-center px-4 transition duration-500 ease-out focus-within:pointer-events-auto focus-within:translate-y-0 focus-within:opacity-100 motion-reduce:transition-none ${
        hidden && !open ? "pointer-events-none -translate-y-4 opacity-0" : ""
      }`}
    >
      <nav className="relative flex w-full max-w-3xl items-center gap-3 md:gap-0 md:rounded-full md:p-1.5 md:pl-5 md:border md:border-black/5 md:bg-white/70 md:shadow-lg md:shadow-black/5 md:backdrop-blur-xl dark:md:border-white/10 dark:md:bg-zinc-900/75">
        {/* Brand (left) */}
        <a
          href="#top"
          className="flex-1 max-md:rounded-full max-md:px-5 max-md:py-3.5 max-md:border max-md:border-black/5 max-md:bg-white/70 max-md:shadow-lg max-md:shadow-black/5 max-md:backdrop-blur-xl dark:max-md:border-white/10 dark:max-md:bg-zinc-900/75 text-sm font-bold uppercase tracking-tight text-zinc-900 dark:text-zinc-100"
        >
          {site.names}
        </a>

        {/* Links (center) */}
        <ul className="hidden items-center gap-0.5 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-black/5 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Contact CTA + mobile button */}
        <div className="flex items-center justify-end md:flex-1">
          <a
            href="#contact"
            className="hidden items-center gap-1 rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 md:flex dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-teal-300"
          >
            Contact
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
            >
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex size-12 cursor-pointer items-center justify-center rounded-full border border-black/5 bg-white/70 shadow-lg shadow-black/5 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/75 text-zinc-900 transition-colors hover:bg-black/5 md:hidden dark:text-zinc-100 dark:hover:bg-white/10"
          >
          <span className="relative block h-4 w-5">
            <span
              className={`absolute left-0 h-0.5 w-5 bg-current transition-all ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 h-0.5 w-5 bg-current transition-opacity ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-5 bg-current transition-all ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <ul className="absolute inset-x-0 top-full mt-2 flex flex-col gap-1 rounded-2xl border border-black/5 bg-white/90 p-2 shadow-lg shadow-black/5 backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-zinc-900/95">
            {site.nav.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-2 text-sm text-zinc-600 transition-colors hover:bg-black/5 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
