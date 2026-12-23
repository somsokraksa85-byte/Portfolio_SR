import { site } from "@/lib/site";

const groups = site.skillGroups;

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-24 py-24 text-zinc-900 sm:py-28 dark:text-zinc-100"
    >
      <div className="relative mx-auto max-w-[1300px] px-6 lg:px-10">
        {/* Header */}
        <div className="fade-scroll from-left flex items-end justify-between gap-6">
          <h2 className="text-6xl font-extrabold uppercase leading-none tracking-tight sm:text-8xl">
            Skills
          </h2>
          <div className="hidden text-right sm:block">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
              What I work with
            </p>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{groups.length} Areas</p>
          </div>
        </div>

        {/* Bracketed category grid */}
        <div className="relative mt-12 p-8 sm:p-10">
          <Brackets />
          <div className="grid items-start gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {groups.map((g, i) => (
              <div
                key={g.title}
                className="fade-scroll"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
                  {g.eyebrow}
                </p>
                <h3 className="mt-2 text-2xl font-bold uppercase tracking-tight">
                  {g.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{g.desc}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span
                      key={s.name}
                      className="inline-flex items-center gap-2 rounded-lg border border-black/10 bg-white px-3 py-2 text-sm font-medium text-zinc-800 shadow-sm transition-colors hover:border-teal-500/50 dark:border-white/10 dark:bg-zinc-800 dark:text-zinc-200"
                    >
                      <img
                        src={`https://cdn.simpleicons.org/${s.slug}`}
                        alt=""
                        aria-hidden
                        className="h-5 w-5 dark:h-6 dark:w-6 dark:rounded-md dark:bg-white dark:p-0.5"
                      />
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Faint L-shaped corner marks around the grid. */
function Brackets() {
  const base = "absolute h-6 w-6 border-zinc-400 dark:border-zinc-600";
  return (
    <>
      <span className={`${base} left-0 top-0 border-l-2 border-t-2`} />
      <span className={`${base} right-0 top-0 border-r-2 border-t-2`} />
      <span className={`${base} bottom-0 left-0 border-b-2 border-l-2`} />
      <span className={`${base} bottom-0 right-0 border-b-2 border-r-2`} />
    </>
  );
}
