"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { projects } from "@/data/projects";
import Scene from "@/components/three/Scene";
import { useIsDark } from "@/lib/theme";
import Armor from "./Armor";

const h = site.hero;
const [firstName, ...rest] = site.name.split(" ");
const lastName = rest.join(" ");

/* Modern backdrop: subtle dot grid + soft color glows. */
function Backdrop() {
  const dark = useIsDark();
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* animated 3D grid lines */}
      <div className="absolute inset-0">
        <Scene fog={dark ? "#121316" : "#f4f5f7"} />
      </div>
      {/* phones: keep the grid faint, the text sits right on it */}
      <div className="absolute inset-0 bg-[#f4f5f7]/70 dark:bg-[#121316]/70 lg:hidden" />
      {/* fade the grid out behind the central content */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_58%_at_50%_50%,#f4f5f7_0%,rgba(244,245,247,0.9)_38%,transparent_78%)] dark:bg-[radial-gradient(ellipse_62%_58%_at_50%_50%,#121316_0%,rgba(18,19,22,0.9)_38%,transparent_78%)]" />
    </div>
  );
}

/* Small corner brackets around a block. */
function Brackets() {
  const base = "absolute h-3.5 w-3.5 border-zinc-300 max-lg:border-zinc-500 dark:border-zinc-600 dark:max-lg:border-zinc-400";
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
    <p className="text-xs font-semibold uppercase tracking-[0.18em] max-lg:whitespace-nowrap max-lg:tracking-[0.08em] text-teal-600 dark:text-teal-400">
      {children}
    </p>
  );
}

function InfoRow({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-3 text-sm font-medium uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
      <span className="text-teal-600 dark:text-teal-400">{icon}</span>
      {children}
    </li>
  );
}

export default function Hero() {
  const [suit, setSuit] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const latest = projects[0];

  // Spotlight that follows the cursor: reveal the armor only around the mouse.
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
      className="relative w-full overflow-clip lg:min-h-screen bg-[#f4f5f7] text-zinc-900 dark:bg-[#121316] dark:text-zinc-100"
    >
      <Backdrop />

      <div className="fade-away relative mx-auto flex max-w-[1600px] flex-col pt-24 lg:grid lg:min-h-screen lg:grid-cols-12 lg:items-center lg:gap-4 lg:px-10 lg:pt-0">
        {/* Left: name + info */}
        <div className="px-6 text-center lg:col-span-3 lg:px-0 lg:text-left">
          <h1 className="text-[min(9.6vw,4rem)] font-extrabold uppercase leading-none tracking-tight lg:text-7xl lg:leading-[0.9]">
            {firstName} <br className="hidden lg:block" />
            {lastName}
          </h1>
          <ul className="mt-8 hidden space-y-3.5 lg:block">
            <InfoRow icon={<IconPin />}>{h.location}</InfoRow>
            <InfoRow icon={<IconBadge />}>{h.role}</InfoRow>
            <InfoRow icon={<IconCode />}>{h.focus}</InfoRow>
          </ul>
        </div>

        {/* Center: portrait — cursor spotlight reveals the armor; click to suit up */}
        <div className="relative flex justify-center lg:col-span-6 lg:self-end">
          <div
            className="relative cursor-pointer"
            onPointerMove={(e) => {
              if (e.pointerType !== "mouse") return; // a tap has no spotlight
              const r = e.currentTarget.getBoundingClientRect();
              setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
            }}
            onPointerLeave={() => setPos(null)}
            onClick={() => setSuit((s) => !s)}
          >
            {/* The photo stays until the armor has closed over it. */}
            <img
              src={h.photo}
              alt={site.name}
              className={`block h-auto w-[min(66vw,24rem)] object-contain object-bottom drop-shadow-[14px_6px_10px_rgba(0,0,0,0.38)] transition-opacity duration-300 motion-reduce:delay-0 lg:h-[92vh] lg:w-auto lg:drop-shadow-xl ${
                suit ? "opacity-0 delay-1300" : "opacity-100"
              }`}
            />
            <div
              aria-hidden
              style={spotlight ? { maskImage: spotlight, WebkitMaskImage: spotlight } : undefined}
              className={`absolute inset-0 ${suit || pos ? "opacity-100" : "opacity-0"} ${
                suit ? "" : "transition-opacity duration-300"
              }`}
            >
              <Armor assembling={suit} />
            </div>
          </div>
        </div>

        {/* Phones and tablets: the same facts in bracketed panels. */}
        <div className="mx-auto mt-7 w-full max-w-xl px-7 pb-24 lg:hidden">
          <div className="grid grid-cols-2 gap-6">
            <Panel label="Currently" title={h.currentlyRole} text={h.currentlyOrg} />
            <Panel label="Latest Project" title={latest.title} text={h.latestMeta} />
          </div>
          <div className="relative mt-6 p-2">
            <Brackets />
            <Label>At a Glance</Label>
            <dl className="mt-3 grid grid-cols-3 gap-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-xs font-medium uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
                    {s.label}
                  </dt>
                  <dd className="mt-1 text-3xl font-extrabold leading-none tracking-tight">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <ul className="mt-8 space-y-3">
            <InfoRow icon={<IconPin />}>{h.location}</InfoRow>
            <InfoRow icon={<IconBadge />}>{h.role}</InfoRow>
            <InfoRow icon={<IconCode />}>{h.focus}</InfoRow>
          </ul>

          <div className="mt-6 flex items-center justify-between gap-3 border-t border-zinc-900/15 pt-6 dark:border-white/15">
            <SuitButton suit={suit} onClick={() => setSuit((s) => !s)} />
            <a
              href="#projects"
              className="inline-flex shrink-0 items-center gap-2 border border-teal-700 px-3.5 py-3.5 text-sm font-semibold uppercase text-teal-700 transition-colors [clip-path:polygon(10px_0,100%_0,100%_calc(100%-10px),calc(100%-10px)_100%,0_100%,0_10px)] active:bg-teal-700 active:text-white focus-visible:bg-teal-700 focus-visible:text-white focus-visible:outline-none dark:border-teal-400 dark:text-teal-400"
            >
              View Projects
              <IconArrow />
            </a>
          </div>
        </div>

        {/* Right: info panel */}
        <div className="hidden space-y-7 lg:col-span-3 lg:block">
          <div>
            <Label>Currently</Label>
            <p className="mt-1.5 text-lg font-bold uppercase tracking-tight">
              {h.currentlyRole}
            </p>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">{h.currentlyOrg}</p>
          </div>

          <div className="h-px bg-zinc-200 dark:bg-zinc-700" />

          <div>
            <Label>Latest Project</Label>
            <p className="mt-1.5 text-lg font-bold uppercase tracking-tight">
              {latest.title}
            </p>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">{h.latestMeta}</p>
          </div>

          <div className="relative pt-2">
            <Brackets />
            <Label>At a Glance</Label>
            <div className="mt-3 grid grid-cols-3 gap-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                    {s.label}
                  </p>
                  <p className="text-3xl font-extrabold tracking-tight">{s.value}</p>
                </div>
              ))}
            </div>
          </div>

          <a
            href="#projects"
            className="relative inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold uppercase tracking-widest text-zinc-900 transition-colors hover:text-teal-600 dark:text-zinc-100 dark:hover:text-teal-300"
          >
            <Brackets />
            View Projects
            <IconArrow />
          </a>
        </div>
      </div>

      {/* Portrait switch (bottom-left) */}
      <div className="absolute bottom-8 left-8 hidden lg:block">
        <SuitButton suit={suit} onClick={() => setSuit((s) => !s)} />
      </div>
    </section>
  );
}

function SuitButton({ suit, onClick }: { suit: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={suit}
      className="group flex cursor-pointer items-center gap-3"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 bg-white/70 text-zinc-700 transition-colors group-hover:border-teal-500 group-hover:text-teal-600 dark:border-zinc-600 dark:bg-zinc-900/75 dark:text-zinc-300 dark:group-hover:text-teal-300">
        <IconSwap />
      </span>
      <span className="text-left">
        <span className="block text-sm font-semibold uppercase tracking-wide text-zinc-900 dark:text-zinc-100">
          {suit ? "Show Real" : "Suit Up"}
        </span>
        <span className="block whitespace-nowrap text-xs text-zinc-500 dark:text-zinc-400">Switch portrait</span>
      </span>
    </button>
  );
}

function Panel({ label, title, text }: { label: string; title: string; text: string }) {
  return (
    <div className="relative p-2">
      <Brackets />
      <Label>{label}</Label>
      <p className="mt-3 font-bold uppercase leading-snug tracking-tight">{title}</p>
      <p className="mt-1 text-sm leading-snug text-zinc-600 dark:text-zinc-400">{text}</p>
    </div>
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
