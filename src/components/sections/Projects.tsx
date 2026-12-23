import { projects } from "@/data/projects";
import type { Project } from "@/types";
import ProjectPicture from "./ProjectPicture";

const buttonShape =
  "[clip-path:polygon(12px_0,100%_0,100%_calc(100%-12px),calc(100%-12px)_100%,0_100%,0_12px)]";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-clip bg-[linear-gradient(to_bottom,#19070a,#2b0a0f_50%,#19070a)] py-24 text-white sm:py-28"
    >
      <div className="relative mx-auto max-w-[1300px] px-6 lg:px-10">
        <h2 className="fade-scroll from-left text-5xl font-extrabold uppercase leading-none tracking-tight sm:text-8xl">
          Projects
        </h2>

        {/* Details left, picture right; every second project is flipped. */}
        <div className="mt-14 space-y-24 sm:mt-20 lg:space-y-44">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
            >
              <div className={`fade-scroll order-2 lg:col-span-5 ${i % 2 ? "from-right" : "from-left lg:order-1"}`}>
                <Details project={p} />
              </div>
              <div className={`fade-scroll order-1 lg:col-span-7 ${i % 2 ? "from-left" : "from-right lg:order-2"}`}>
                <ProjectPicture project={p} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Details({ project: p }: { project: Project }) {
  const facts = [
    ["Type", p.type],
    ["Year", p.year],
    ["Status", p.status],
  ].filter(([, value]) => value);

  return (
    <>
      <h3 className="text-balance text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
        {p.title}
      </h3>
      <p className="mt-5 max-w-[52ch] text-pretty text-base leading-7 text-[#e2cfcb]">
        {p.description}
      </p>

      {facts.length > 0 && (
        <dl className="mt-8 border-b border-[#e5b04a]/25 text-sm">
          {facts.map(([label, value]) => (
            <div
              key={label}
              className="flex justify-between gap-6 border-t border-[#e5b04a]/25 py-3"
            >
              <dt className="text-[#c4a5a0]">{label}</dt>
              <dd className="text-right font-medium text-white">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      {p.stack && (
        <ul aria-label="Built with" className="mt-6 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <li
              key={s}
              className="border border-[#e5b04a]/40 bg-[#e5b04a]/10 px-3 py-1.5 text-xs font-medium text-[#f7d68a]"
            >
              {s}
            </li>
          ))}
        </ul>
      )}

      {(p.href || p.repo) && (
        <div className="mt-8 flex flex-wrap items-center gap-4 text-sm font-semibold">
          {p.href && (
            <ProjectButton href={p.href} className="bg-[#f2c14e] text-[#2a0b0f]">
              Live demo
            </ProjectButton>
          )}
          {p.repo && (
            <ProjectButton href={p.repo} className="bg-[#f7e9e6] text-[#2a0b0f]">
              GitHub
            </ProjectButton>
          )}
        </div>
      )}
    </>
  );
}

/* A link, or an inactive "soon" label while there is no address yet. */
function ProjectButton({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: React.ReactNode;
}) {
  if (href === "soon") {
    return (
      <span className={`bg-[#5a2a2d] px-6 py-3.5 text-[#f0d9d4] ${buttonShape}`}>
        {children} <span className="font-normal">(coming soon)</span>
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`px-6 py-3.5 transition-colors hover:bg-white focus-visible:bg-white ${className} ${buttonShape}`}
    >
      {children}
    </a>
  );
}
