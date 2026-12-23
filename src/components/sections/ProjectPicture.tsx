"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/types";
import Faceplate from "./Faceplate";

const frameShape =
  "[clip-path:polygon(28px_0,100%_0,100%_calc(100%-28px),calc(100%-28px)_100%,0_100%,0_28px)]";

/* A project's picture in its armored frame. The faceplate opens once, on scroll. */
export default function ProjectPicture({ project: p }: { project: Project }) {
  const [shut, setShut] = useState(false);
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setShut(!entry.isIntersecting);
        if (entry.isIntersecting) io.disconnect();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="relative">
      <Reactor on={!shut} />
      <div
        ref={frame}
        className={`relative bg-[linear-gradient(135deg,#fbe3a0,#a26d17_35%,#f2cb6c_60%,#8a5a12)] p-[3px] ${frameShape}`}
      >
        <div className={`relative aspect-[40/21] overflow-hidden bg-[#2a0b0f] ${frameShape}`}>
          {p.image ? (
            <Image
              src={p.image}
              alt={`${p.title} preview`}
              fill
              sizes="(min-width: 1300px) 700px, (min-width: 1024px) 56vw, 92vw"
              className="object-cover object-top"
            />
          ) : (
            <Blueprint />
          )}
          <Faceplate shut={shut} />
        </div>
      </div>
    </div>
  );
}

/* Reactor rings behind the picture; they turn as the faceplate opens. */
function Reactor({ on }: { on: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 400"
      fill="none"
      stroke="#e5b04a"
      className="pointer-events-none absolute left-1/2 top-1/2 hidden w-[80%] transition-transform delay-300 duration-1000 ease-[cubic-bezier(0.7,0,0.15,1)] motion-reduce:transition-none lg:block"
      style={{ transform: `translate(-50%, -50%) rotate(${on ? 54 : 0}deg)` }}
    >
      <circle cx="200" cy="200" r="196" strokeOpacity="0.3" />
      <circle cx="200" cy="200" r="184" strokeOpacity="0.22" strokeWidth="14" pathLength={100} strokeDasharray="8 2" />
      <circle cx="200" cy="200" r="168" strokeOpacity="0.5" strokeWidth="1.5" pathLength={100} strokeDasharray="22 28" />
    </svg>
  );
}

/* Stands in for the picture until a project has a screenshot. */
function Blueprint() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#5a141a,#2a0b0f_75%)]">
      <svg
        aria-hidden
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        stroke="#f2cb6c"
        strokeOpacity="0.5"
        strokeWidth="1.5"
        className="h-full w-full"
      >
        <path d="M130 90H670V370H130ZM130 122H670M250 122V370" />
        <path d="M148 106h.1M164 106h.1M180 106h.1" strokeWidth="6" strokeLinecap="round" />
        <path d="M150 150h70M150 176h56M150 202h64M150 228h48" />
        <path d="M274 146H386V206H274ZM404 146H516V206H404ZM534 146H646V206H534Z" />
        <path d="M274 230H646V346H274ZM274 259H646M274 288H646M274 317H646M380 230V346M520 230V346" />
      </svg>
      <p className="absolute inset-x-0 bottom-[12%] text-center text-xs font-medium text-[#fbe3a0] sm:text-sm">
        Screenshot coming soon
      </p>
    </div>
  );
}
