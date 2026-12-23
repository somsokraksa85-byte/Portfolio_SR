import { site } from "@/lib/site";
import ContactChat from "./ContactChat";
import CopyEmail from "./CopyEmail";
import LocalTime from "./LocalTime";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-10 overflow-x-clip pb-24 pt-24 text-zinc-900 sm:pt-28 dark:text-zinc-100"
    >
      <div className="mx-auto grid max-w-[1300px] grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="fade-scroll from-left lg:col-span-6">
          <h2 className="text-5xl font-extrabold uppercase leading-none tracking-tight sm:text-8xl">
            Contact
          </h2>
          <p className="mt-6 max-w-[40ch] text-pretty text-lg leading-8 text-zinc-700 sm:mt-8 dark:text-zinc-300">
            Have a job, a project or an idea? Answer three short questions and
            your email to me is ready.
          </p>

          <dl className="mt-10 max-w-[520px] border-b border-zinc-900/15 dark:border-white/15">
            <Fact label="Email">
              <a
                href={`mailto:${site.email}`}
                className="wrap-anywhere underline decoration-teal-600 decoration-2 underline-offset-4 hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 dark:hover:text-teal-300 dark:focus-visible:outline-teal-400"
              >
                {site.email}
              </a>
              <CopyEmail email={site.email} />
            </Fact>
            <Fact label="Based in">{site.hero.location}</Fact>
            <Fact label="My local time">
              <LocalTime zone="Asia/Phnom_Penh" />
            </Fact>
          </dl>
        </div>

        <div className="fade-scroll from-right lg:col-span-6 lg:pt-3">
          <ContactChat email={site.email} name={site.name} />
        </div>
      </div>
    </section>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-6 border-t border-zinc-900/15 py-4 dark:border-white/15">
      <dt className="shrink-0 text-zinc-600 dark:text-zinc-400">{label}</dt>
      <dd className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2 text-right font-semibold">
        {children}
      </dd>
    </div>
  );
}
