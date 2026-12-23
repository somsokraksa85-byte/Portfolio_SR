"use client";

import { useEffect, useRef } from "react";

type HelperProps = { happy: boolean; reading: boolean };

/** The little robot of the contact chat. Its eyes follow the pointer. */
export default function Helper({ happy, reading }: HelperProps) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    function look(e: PointerEvent) {
      const svg = ref.current;
      if (!svg) return;
      const box = svg.getBoundingClientRect();
      const dx = e.clientX - (box.left + box.width / 2);
      const dy = e.clientY - (box.top + box.height * 0.4);
      const far = Math.max(Math.hypot(dx, dy), 90);
      svg.style.setProperty("--look-x", `${(dx / far) * 9}px`);
      svg.style.setProperty("--look-y", `${(dy / far) * 7}px`);
    }
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, []);

  return (
    <svg ref={ref} aria-hidden viewBox="0 0 200 216" className="helper h-auto w-full overflow-visible">
      <ellipse cx="100" cy="208" rx="52" ry="7" className="fill-zinc-900/10 dark:fill-black/40" />
      <ellipse cx="80" cy="200" rx="19" ry="10" fill="#aab2ba" />
      <ellipse cx="120" cy="200" rx="19" ry="10" fill="#aab2ba" />
      <g className="helper-bob">
        {/* resting arm */}
        <path d="M66 152 46 172" stroke="#96202a" strokeWidth="17" strokeLinecap="round" />
        <circle cx="44" cy="175" r="11" fill="#d5dade" />
        {/* waving arm */}
        <g className="helper-wave">
          <path d="M134 154 176 150" stroke="#96202a" strokeWidth="17" strokeLinecap="round" />
          <circle cx="181" cy="149" r="12" fill="#d5dade" />
        </g>
        <rect x="60" y="126" width="80" height="70" rx="30" fill="#c2303a" />
        <circle cx="100" cy="166" r="16" fill="#fff" />
        <path d="M103 154 91 169h8l-3 11 13-16h-8Z" fill="#f2b52c" />
        <Head happy={happy} reading={reading} />
      </g>
      {happy && (
        <g fill="#ee6a86">
          {[[22, 40, 0], [176, 28, 180], [100, -8, 360], [190, 84, 520], [6, 92, 680]].map(([x, y, delay]) => (
            <path
              key={x}
              className="helper-heart"
              style={{ animationDelay: `${delay}ms` }}
              transform={`translate(${x} ${y})`}
              d="M0 9C-14 0-9-10-3-8-1-7 0-5 0-4 0-5 1-7 3-8 9-10 14 0 0 9Z"
            />
          ))}
        </g>
      )}
    </svg>
  );
}

/** Just the face, for the small picture beside each message. */
export function HelperFace() {
  return (
    <svg aria-hidden viewBox="14 0 172 146" className="h-auto w-full">
      <Head happy={false} reading={false} />
    </svg>
  );
}

function Head({ happy, reading }: HelperProps) {
  return (
    <g>
      <g fill="#c9cfd5" stroke="#c9cfd5" strokeWidth="6" strokeLinejoin="round">
        <path d="M44 48 30 12 66 32Z" />
        <path d="M156 48 170 12 134 32Z" />
        <path d="M91 32 100 6 109 32Z" />
      </g>
      <rect x="18" y="72" width="164" height="32" rx="14" fill="#f2b52c" />
      <rect x="28" y="26" width="144" height="114" rx="54" fill="#d23a44" />
      <path d="M56 46C66 38 78 36 88 36" stroke="#ee7f84" strokeWidth="7" strokeLinecap="round" fill="none" />
      <rect x="42" y="54" width="116" height="70" rx="34" fill="#2b0c12" />
      <g fill="#ee6a86" opacity="0.75">
        <ellipse cx="62" cy="104" rx="9" ry="5" />
        <ellipse cx="138" cy="104" rx="9" ry="5" />
      </g>
      {happy ? (
        <g stroke="#b9fff0" strokeWidth="7" strokeLinecap="round" fill="none">
          <path d="M66 90q11-15 22 0" />
          <path d="M112 90q11-15 22 0" />
        </g>
      ) : (
        <g className="helper-look">
          <g transform={reading ? "translate(0 5)" : undefined}>
            <g className="helper-blink">
              <ellipse cx="77" cy="85" rx="11" ry="14" fill="#b9fff0" />
              <ellipse cx="123" cy="85" rx="11" ry="14" fill="#b9fff0" />
              <circle cx="81" cy="80" r="4" fill="#fff" />
              <circle cx="127" cy="80" r="4" fill="#fff" />
            </g>
          </g>
        </g>
      )}
      <path
        d={happy ? "M90 102q10 14 20 0Z" : "M92 104q8 7 16 0"}
        stroke="#b9fff0"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={happy ? "#b9fff0" : "none"}
      />
    </g>
  );
}
