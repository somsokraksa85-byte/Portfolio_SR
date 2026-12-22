import { site } from "@/lib/site";

const a = site.about;
const h = site.hero;
const meta = [h.location, h.role, h.focus];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-zinc-950 py-24 text-white sm:py-32"
    >
      {/* Top divider glow — clean seam from the light hero */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-400/40 to-transparent" />

      {/* Simple backdrop: tech grid + vignette */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(20,184,166,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(20,184,166,0.07)_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,transparent_0%,rgba(9,9,11,0.6)_100%)]" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Framed portrait */}
          <div className="relative mx-auto w-full max-w-sm">
            <Brackets />
            <div className="absolute inset-8 -z-10 rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.35)_0%,transparent_65%)] blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-teal-400/15 bg-white/[0.03] p-2 backdrop-blur-sm">
              <img
                src={h.photo}
                alt={`${site.name} suited up`}
                className="aspect-[4/5] w-full object-contain object-bottom drop-shadow-[0_0_30px_rgba(20,184,166,0.4)]"
              />
            </div>
          </div>

          {/* About text */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-400">
              About
            </p>
            <h2 className="mt-4 max-w-md text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              {a.heading}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-7 text-zinc-300">
              {a.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {/* Meta chips — echo the hero details */}
            <div className="mt-8 flex flex-wrap gap-2">
              {meta.map((m) => (
                <span
                  key={m}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-300"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Brackets() {
  const base = "absolute h-6 w-6 border-teal-400/60";
  return (
    <>
      <span className={`${base} -left-2 -top-2 border-l-2 border-t-2`} />
      <span className={`${base} -right-2 -top-2 border-r-2 border-t-2`} />
      <span className={`${base} -bottom-2 -left-2 border-b-2 border-l-2`} />
      <span className={`${base} -bottom-2 -right-2 border-b-2 border-r-2`} />
    </>
  );
}
