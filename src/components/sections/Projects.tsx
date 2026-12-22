import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative mx-auto max-w-5xl scroll-mt-24 px-6 py-24"
    >
      <h2 className="text-3xl font-semibold tracking-tight text-zinc-900">
        Projects
      </h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <a
            key={p.title}
            href={p.href}
            className="rounded-xl border border-black/10 bg-white/70 p-6 shadow-sm backdrop-blur-sm transition-colors hover:border-teal-500/50 hover:bg-white"
          >
            <h3 className="text-lg font-medium text-zinc-900">{p.title}</h3>
            <p className="mt-2 text-sm text-zinc-600">{p.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
