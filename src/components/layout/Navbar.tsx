"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const links = site.nav.filter((l) => l.href !== "#contact");

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-4 z-30 flex justify-center px-4">
      <nav className="relative flex w-full max-w-2xl items-center rounded-full border border-black/5 bg-white/70 p-1.5 pl-5 shadow-lg shadow-black/5 backdrop-blur-xl">
        {/* Brand (left) */}
        <a
          href="#top"
          className="flex-1 text-sm font-bold uppercase tracking-tight text-zinc-900"
        >
          {site.name}
        </a>

        {/* Links (center) */}
        <ul className="hidden items-center gap-0.5 sm:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-black/5 hover:text-zinc-900"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Contact CTA + mobile button */}
        <div className="flex flex-1 items-center justify-end">
          <a
            href="#contact"
            className="hidden items-center gap-1 rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 sm:flex"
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
            className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-900 transition-colors hover:bg-black/5 sm:hidden"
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
          <ul className="absolute inset-x-2 top-full mt-2 flex flex-col gap-1 rounded-2xl border border-black/5 bg-white/90 p-2 shadow-lg shadow-black/5 backdrop-blur-xl sm:hidden">
            {site.nav.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-2 text-sm text-zinc-600 transition-colors hover:bg-black/5 hover:text-zinc-900"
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
