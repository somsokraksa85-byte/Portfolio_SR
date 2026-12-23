import type { ReactNode } from "react";
import { site } from "@/lib/site";
import type { Job } from "@/types";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-24 pb-24 pt-8 text-zinc-900 sm:pb-32 dark:text-zinc-100"
    >
      <div className="mx-auto max-w-[1300px] px-6 lg:px-10">
        <h2 className="fade-scroll from-left text-[2.6rem] font-extrabold uppercase leading-none tracking-tight sm:text-8xl">
          Experience
        </h2>

        <div className="mt-12 grid items-center gap-14 sm:mt-16 lg:grid-cols-12 lg:gap-16">
          <div className="fade-scroll from-left space-y-14 lg:col-span-6">
            {site.experience.map((job) => (
              <Role key={`${job.company}-${job.role}`} job={job} />
            ))}
          </div>

          <div className="lg:col-span-6">
            <Stack />
          </div>
        </div>
      </div>
    </section>
  );
}

function Role({ job }: { job: Job }) {
  const facts = [job.period, job.location].filter(Boolean);

  return (
    <article className="border-l-4 border-teal-500 pl-6 sm:pl-8">
      <h3 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
        {job.role}
      </h3>
      <p className="mt-4 text-xl font-semibold text-teal-700 sm:text-2xl dark:text-teal-400">{job.company}</p>
      {facts.length > 0 && (
        <p className="mt-2 text-sm font-medium text-zinc-600 dark:text-zinc-400">{facts.join(", ")}</p>
      )}
      <p className="mt-6 max-w-[50ch] text-pretty text-base leading-7 text-zinc-700 dark:text-zinc-300">
        {job.summary}
      </p>
      {job.points && (
        <ul className="mt-6 max-w-[54ch] space-y-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
          {job.points.map((point) => (
            <li key={point} className="flex gap-3">
              <span aria-hidden className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-teal-500" />
              {point}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

/* The full stack as three plates, one above the other, each with its label. */
function Stack() {
  const art = [<Screen key="s" />, <Routes key="r" />, <Tables key="t" />];
  const tone = [
    { top: "fill-[#14b8a6]", left: "fill-[#0f766e]", right: "fill-[#115e59]", ink: "#ecfdf9" },
    { top: "fill-white", left: "fill-[#c9ced4]", right: "fill-[#aab1b9]", ink: "#0f766e" },
    {
      top: "fill-[#27272a] dark:fill-[#3f3f46]",
      left: "fill-[#18181b] dark:fill-[#2c2c31]",
      right: "fill-[#09090b] dark:fill-[#222226]",
      ink: "#5eead4",
    },
  ];

  return (
    <ol aria-label="What I cover across the stack">
      {site.stackLayers.map((layer, i) => (
        <li
          key={layer.name}
          className="fade-scroll from-right relative mt-3 grid grid-cols-[136px_1fr] items-center gap-4 first:mt-0 sm:-mt-16 sm:grid-cols-[280px_1fr] sm:gap-6"
          style={{ zIndex: 3 - i, transitionDelay: `${i * 140}ms` }}
        >
          <svg
            aria-hidden
            viewBox="0 0 280 184"
            className="w-full drop-shadow-[0_14px_14px_rgba(24,24,27,0.16)]"
          >
            <path d="M10 80 140 155V179L10 104Z" className={tone[i].left} />
            <path d="M270 80 140 155V179L270 104Z" className={tone[i].right} />
            <path d="M140 5 270 80 140 155 10 80Z" className={tone[i].top} />
            {/* flat 100×100 artwork laid onto the top face */}
            <g
              transform="matrix(1.3 0.75 -1.3 0.75 140 5)"
              fill="none"
              stroke={tone[i].ink}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {art[i]}
            </g>
          </svg>
          <div className="border-t border-zinc-400/60 pt-3 dark:border-zinc-600">
            <h4 className="text-lg font-bold tracking-tight sm:text-xl">{layer.name}</h4>
            <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{layer.tools.join(", ")}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Screen(): ReactNode {
  return (
    <>
      <rect x="16" y="16" width="68" height="68" rx="5" />
      <path d="M16 32H84M24 24h.1M32 24h.1M26 44H50M26 54H44M60 44H74V74H60ZM26 72H44" />
    </>
  );
}

function Routes(): ReactNode {
  return (
    <>
      <circle cx="50" cy="50" r="11" />
      <circle cx="22" cy="24" r="6" />
      <circle cx="78" cy="24" r="6" />
      <circle cx="22" cy="76" r="6" />
      <circle cx="78" cy="76" r="6" />
      <path d="M27 28 41 43M73 28 59 43M27 72 41 57M73 72 59 57" />
    </>
  );
}

function Tables(): ReactNode {
  return (
    <>
      <rect x="16" y="18" width="68" height="64" rx="4" />
      <path d="M16 34H84M16 50H84M16 66H84M40 18V82" />
    </>
  );
}
