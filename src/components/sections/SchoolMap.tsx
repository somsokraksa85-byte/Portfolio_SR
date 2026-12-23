"use client";

import { useState } from "react";

const TICKS = Array.from({ length: 90 }, (_, i) => i * 4);

/*
 * Round OpenStreetMap with a pin on the school. At rest it is toned to match
 * the page and ignores the mouse, so scrolling past never zooms it by accident.
 * "Move the map" switches it to the live, full-color map.
 */
export default function SchoolMap({ name, lat, lon }: { name: string; lat: number; lon: number }) {
  const [active, setActive] = useState(false);
  const bbox = [lon - 0.0032, lat - 0.0032, lon + 0.0032, lat + 0.0032].join(",");
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${lat}%2C${lon}`;

  return (
    <div className="mx-auto w-full max-w-[600px]">
      <div className="relative aspect-square">
        <svg
          aria-hidden
          viewBox="0 0 600 600"
          fill="none"
          className="stroke-[#0f766e] dark:stroke-[#2dd4bf] ring-turn absolute inset-0 h-full w-full"
        >
          {TICKS.map((a) => (
            <path
              key={a}
              d={a % 20 ? "M300 8V18" : "M300 4V24"}
              strokeWidth={a % 20 ? 1.5 : 3}
              strokeOpacity={a % 20 ? 0.45 : 1}
              transform={`rotate(${a} 300 300)`}
            />
          ))}
          <path d="M300 36A264 264 0 0 1 564 300" stroke="#14b8a6" strokeWidth="6" strokeLinecap="round" />
          <path d="M300 564A264 264 0 0 1 113 487" className="stroke-[#18181b] dark:stroke-white" strokeWidth="6" strokeLinecap="round" />
        </svg>

        <div
          className="absolute inset-[8.5%] overflow-clip rounded-full bg-[#dfe9e6] shadow-[0_30px_60px_-25px_rgba(7,33,31,0.55)] dark:bg-zinc-800"
          onMouseLeave={() => setActive(false)}
        >
          <iframe
            src={src}
            title={`Map showing ${name}`}
            loading="lazy"
            tabIndex={active ? 0 : -1}
            className={`h-full w-full border-0 transition-[filter] duration-700 ${
              active ? "" : "pointer-events-none contrast-[1.05] grayscale dark:invert"
            }`}
          />
          {!active && (
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute inset-0 bg-teal-500/20 mix-blend-multiply dark:bg-teal-300/60" />
              {/* the tip of the pin sits on the exact center */}
              <svg
                viewBox="0 0 48 60"
                className="absolute left-1/2 top-1/2 w-14 -translate-x-1/2 -translate-y-full drop-shadow-lg"
              >
                <path d="M24 60C10 42 2 34 2 23a22 22 0 0 1 44 0c0 11-8 19-22 37Z" className="fill-[#18181b] dark:fill-white" />
                <circle cx="24" cy="23" r="9" className="fill-[#5eead4] dark:fill-[#0f766e]" />
              </svg>
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm">
        <button
          type="button"
          aria-pressed={active}
          onClick={() => setActive((v) => !v)}
          className="rounded-full border border-zinc-900/25 px-4 py-2 font-semibold text-zinc-900 transition-colors hover:border-zinc-900 hover:bg-zinc-900 hover:text-white dark:border-white/30 dark:text-zinc-100 dark:hover:border-white dark:hover:bg-white dark:hover:text-zinc-900"
        >
          {active ? "Lock the map" : "Move the map"}
        </button>
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noreferrer"
          className="text-zinc-600 underline-offset-4 hover:underline dark:text-zinc-400"
        >
          © OpenStreetMap contributors
        </a>
      </div>
    </div>
  );
}
