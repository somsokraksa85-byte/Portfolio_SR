"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { projects } from "@/data/projects";
import Scene from "@/components/three/Scene";

const h = site.hero;
const [firstName, ...rest] = site.name.split(" ");
const lastName = rest.join(" ");

/* Modern backdrop: subtle dot grid + soft color glows. */
function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* animated 3D grid lines */}
      <div className="absolute inset-0">
        <Scene />
      </div>
      {/* fade the grid out behind the central content */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_58%_at_50%_50%,#f4f5f7_0%,rgba(244,245,247,0.9)_38%,transparent_78%)]" />
    </div>
  );
}

/* Small corner brackets around a block. */
function Brackets() {
  const base = "absolute h-3.5 w-3.5 border-zinc-300";
  return (
    <>
      <span className={`${base} -left-2 -top-2 border-l-2 border-t-2`} />
      <span className={`${base} -right-2 -top-2 border-r-2 border-t-2`} />
      <span className={`${base} -bottom-2 -left-2 border-b-2 border-l-2`} />
      <span className={`${base} -bottom-2 -right-2 border-b-2 border-r-2`} />
    </>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-600">
      {children}
    </p>
  );
}

function InfoRow({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-3 text-sm font-medium uppercase tracking-wide text-zinc-600">
      <span className="text-teal-600">{icon}</span>
      {children}
    </li>
  );
}

export default function Hero() {
  const [suit, setSuit] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const latest = projects[0];

  // Spotlight that follows the cursor: reveal the alt image only around the mouse.
  const R = 150;
  const spotlight =
    pos && !suit
      ? `radial-gradient(circle ${R}px at ${pos.x}px ${pos.y}px, #000 0%, #000 45%, transparent 78%)`
      : undefined;
  const stats = [
    { label: "Projects", value: String(projects.length) },
    { label: "Skills", value: h.skills },
    { label: "Years", value: h.years },
  ];

  return (
    <section
      id="top"
      className="relative min-h-screen w-full overflow-hidden bg-[#f4f5f7] text-zinc-900"
    >
      <Backdrop />

      <div className="relative mx-auto grid min-h-screen max-w-[1600px] grid-cols-1 items-center gap-10 px-6 pb-16 pt-28 lg:grid-cols-12 lg:gap-4 lg:px-10 lg:pb-0 lg:pt-0">
        {/* Left: name + info */}
        <div className="order-2 lg:order-1 lg:col-span-3">
          <h1 className="text-6xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-7xl">
            {firstName}
            <br />
            {lastName}
          </h1>
          <ul className="mt-8 space-y-3.5">
            <InfoRow icon={<IconPin />}>{h.location}</InfoRow>
            <InfoRow icon={<IconBadge />}>{h.role}</InfoRow>
            <InfoRow icon={<IconCode />}>{h.focus}</InfoRow>
          </ul>
        </div>

        {/* Center: portrait — cursor spotlight reveals the alt image; click to pin */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-6 lg:self-end">
          <div
            className="relative cursor-pointer"
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
            }}
            onMouseLeave={() => setPos(null)}
            onClick={() => setSuit((s) => !s)}
          >
            <img
              src={h.photo}
              alt={site.name}
              className={`block h-[46vh] w-auto object-contain object-bottom drop-shadow-xl transition-opacity duration-300 sm:h-[60vh] lg:h-[92vh] ${
                suit ? "opacity-0" : "opacity-100"
              }`}
            />
            <img
              src={h.photoAlt}
              aria-hidden
              onError={(e) => {
                // Hide the overlay if the alt image isn't present.
                if (e.currentTarget.src.endsWith(h.photoAlt))
                  e.currentTarget.style.display = "none";
              }}
              alt=""
              style={spotlight ? { maskImage: spotlight, WebkitMaskImage: spotlight } : undefined}
              className={`absolute inset-0 h-full w-full object-contain object-bottom drop-shadow-xl ${
                suit || pos ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>
        </div>

        {/* Right: info panel */}
        <div className="order-3 space-y-7 lg:col-span-3">
          <div>
            <Label>Currently</Label>
            <p className="mt-1.5 text-lg font-bold uppercase tracking-tight">
              {h.currentlyRole}
            </p>
            <p className="text-sm text-zinc-500">{h.currentlyOrg}</p>
          </div>

          <div className="h-px bg-zinc-200" />

          <div>
            <Label>Latest Project</Label>
            <p className="mt-1.5 text-lg font-bold uppercase tracking-tight">
              {latest.title}
            </p>
            <p className="text-sm text-zinc-500">{h.latestMeta}</p>
          </div>

          <div className="relative pt-2">
            <Brackets />
            <Label>At a Glance</Label>
            <div className="mt-3 grid grid-cols-3 gap-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-widest text-zinc-500">
                    {s.label}
                  </p>
                  <p className="text-3xl font-extrabold tracking-tight">{s.value}</p>
                </div>
              ))}
            </div>
          </div>

          <a
            href="#projects"
            className="relative inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold uppercase tracking-widest text-zinc-900 transition-colors hover:text-teal-600"
          >
            <Brackets />
            View Projects
            <IconArrow />
          </a>
        </div>
      </div>

      {/* Portrait switch (bottom-left) */}
      <button
        type="button"
        onClick={() => setSuit((s) => !s)}
        aria-pressed={suit}
        className="group absolute bottom-6 left-6 flex items-center gap-3 lg:bottom-8 lg:left-8"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 bg-white/70 text-zinc-700 transition-colors group-hover:border-teal-500 group-hover:text-teal-600">
          <IconSwap />
        </span>
        <span className="text-left">
          <span className="block text-sm font-semibold uppercase tracking-wide text-zinc-900">
            {suit ? "Show Real" : "Suit Up"}
          </span>
          <span className="block text-xs text-zinc-500">Switch portrait</span>
        </span>
      </button>
    </section>
  );
}

/* --- icons --- */
const svg = "h-4 w-4";
function IconPin() {
  return (
    <svg className={svg} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function IconBadge() {
  return (
    <svg className={svg} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="m22 10-10-6L2 10l10 6 10-6Z" />
      <path d="M6 12v5c0 1 2.7 3 6 3s6-2 6-3v-5" />
    </svg>
  );
}
function IconCode() {
  return (
    <svg className={svg} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
    </svg>
  );
}
function IconSwap() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="m17 2 4 4-4 4" />
      <path d="M3 11V9a4 4 0 0 1 4-4h14" />
      <path d="m7 22-4-4 4-4" />
      <path d="M21 13v2a4 4 0 0 1-4 4H3" />
    </svg>
  );
}
function IconArrow() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}
