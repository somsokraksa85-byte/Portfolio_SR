import Image from "next/image";
import { site } from "@/lib/site";
import SchoolMap from "./SchoolMap";

export default function Education() {
  return (
    <section
      id="education"
      className="relative scroll-mt-10 pb-8 pt-24 text-zinc-900 sm:pt-28 dark:text-zinc-100"
    >
      <div className="mx-auto max-w-[1300px] space-y-20 px-6 lg:px-10">
        {site.education.map((e, i) => {
          const facts = [
            ["Degree", e.degree],
            ["Years", e.period],
            ["Status", e.status],
            ["Location", e.location],
          ].filter(([, value]) => value);

          return (
            <article key={e.school} className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
              <div className="fade-scroll from-left lg:col-span-6">
                {i === 0 && (
                  <h2 className="text-[2.6rem] font-extrabold uppercase leading-none tracking-tight sm:text-8xl">
                    Education
                  </h2>
                )}
                <div className="mt-10 flex items-center gap-5 sm:mt-14 sm:gap-7">
                  {e.logo && (
                    <Image
                      src={e.logo}
                      alt={`${e.school} logo`}
                      width={566}
                      height={542}
                      sizes="128px"
                      className="h-auto w-20 shrink-0 sm:w-32"
                    />
                  )}
                  <h3 className="text-4xl font-extrabold leading-[1.02] tracking-tight text-teal-700 sm:text-5xl dark:text-teal-400">
                    {e.school}
                  </h3>
                </div>
                <p className="mt-5 max-w-[48ch] text-pretty text-lg leading-8 text-zinc-700 dark:text-zinc-300">
                  {e.summary}
                </p>
                <dl className="mt-8 max-w-[520px] border-b border-zinc-900/15 dark:border-white/15">
                  {facts.map(([label, value]) => (
                    <div
                      key={label}
                      className="flex justify-between gap-6 border-t border-zinc-900/15 py-4 dark:border-white/15"
                    >
                      <dt className="text-zinc-600 dark:text-zinc-400">{label}</dt>
                      <dd className="text-right font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>
                {e.map && (
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${e.school}, ${e.location ?? ""}`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-flex rounded-full bg-zinc-900 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-teal-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-teal-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
                  >
                    Get directions
                  </a>
                )}
              </div>

              {e.map && (
                <div className="fade-scroll from-right lg:col-span-6">
                  <SchoolMap name={e.school} lat={e.map.lat} lon={e.map.lon} />
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
