import { useId } from "react";

const BOLT = "M0 0 61 46 58 20 119 66 44 48 44 74Z";
const COILS = [0, 1, 2, 3, 4];

/*
 * Helmet that covers a project picture until it scrolls into view. The brow and
 * visor lift, the jaw drops. Drawn to match the armor in design/armor.svg.
 * The picture frame is a little wider, so the top and bottom edges are trimmed.
 */
export default function Faceplate({ shut }: { shut: boolean }) {
  const id = useId();
  const fill = (name: string) => `url(#${id}-${name})`;
  const plate = `transition-transform ${
    shut ? "duration-300 ease-in" : "delay-300 duration-900 ease-[cubic-bezier(0.7,0,0.15,1)]"
  }`;

  return (
    <svg
      aria-hidden
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full motion-reduce:hidden"
    >
      <defs>
        <linearGradient id={`${id}-shell`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9303a" />
          <stop offset="0.5" stopColor="#8f1722" />
          <stop offset="1" stopColor="#560c14" />
        </linearGradient>
        <linearGradient id={`${id}-silver`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6e3e3" />
          <stop offset="0.45" stopColor="#968f90" />
          <stop offset="0.7" stopColor="#cbc6c6" />
          <stop offset="1" stopColor="#7a7274" />
        </linearGradient>
        <linearGradient id={`${id}-copper`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8f5232" />
          <stop offset="0.5" stopColor="#eaa67b" />
          <stop offset="1" stopColor="#8f5232" />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#40191f" />
          <stop offset="0.5" stopColor="#170609" />
          <stop offset="1" stopColor="#341116" />
        </linearGradient>
      </defs>

      {/* Jaw */}
      <g className={plate} style={{ transform: shut ? "none" : "translateY(180px)" }}>
        <path d="M0 330H230L300 400H500L570 330H800V500H0Z" fill="#6a0f19" />
        <path
          d="M230 330 300 400H500L570 330 616 368 548 500H252L184 368Z"
          fill={fill("silver")}
          stroke="#2c070c"
          strokeWidth="3"
        />
        <path
          d="M262 392 290 464M298 420 320 476M538 392 510 464M502 420 480 476"
          stroke="#3a2a2d"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path d="M400 400V500" stroke="#625658" strokeWidth="2" />
      </g>

      {/* Brow and visor */}
      <g className={plate} style={{ transform: shut ? "none" : "translateY(-410px)" }}>
        <path
          d="M0 0H800V330H570L500 400H300L230 330H0Z"
          fill={fill("shell")}
          stroke="#2c070c"
          strokeWidth="3"
        />
        <path
          d="M176 0 158 96 186 330M624 0 642 96 614 330M250 0 262 74 352 104M550 0 538 74 448 104"
          fill="none"
          stroke="#450a11"
          strokeWidth="4"
        />
        {[94, 654].map((x) => (
          <g key={x}>
            <rect x={x + 5} y="128" width="42" height="146" rx="10" fill="#1c070a" />
            {COILS.map((i) => (
              <rect key={i} x={x} y={138 + i * 27} width="52" height="17" rx="8.5" fill={fill("copper")} />
            ))}
          </g>
        ))}
        <path
          d="M212 104 400 162 588 104 604 210 572 316 497 388H303L228 316 196 210Z"
          fill={fill("silver")}
          stroke="#4d4143"
          strokeWidth="2"
        />
        <path
          d="M230 130 400 182 570 130 582 210 553 306 488 368H312L247 306 218 210Z"
          fill={fill("glass")}
        />
        <path d="M244 142 316 164 276 330 250 304 226 210Z" fill="#ffd9d6" fillOpacity="0.08" />
        <path d="M400 14 430 88 422 160 400 208 378 160 370 88Z" fill="#d6d1d1" />
        <path d="M400 14 430 88 422 160 400 208Z" fill="#857b7d" />

        {/* The eyes are lit while the helmet is shut and dim as it lifts. */}
        <g
          fill="#fff6f4"
          className={`transition-opacity ${shut ? "opacity-100" : "opacity-20 delay-300 duration-500"}`}
          style={{ filter: "drop-shadow(0 0 9px #ff5a5f) drop-shadow(0 0 22px #ff5a5f)" }}
        >
          <path d={BOLT} transform="translate(252 212)" />
          <path d={BOLT} transform="translate(548 212) scale(-1 1)" />
        </g>
      </g>
    </svg>
  );
}
