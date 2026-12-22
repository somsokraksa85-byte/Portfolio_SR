import { site } from "@/lib/site";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative mx-auto max-w-3xl scroll-mt-24 px-6 py-24 text-center"
    >
      <h2 className="text-3xl font-semibold tracking-tight text-zinc-900">
        Get in touch
      </h2>
      <p className="mt-4 text-lg text-zinc-600">
        Want to work together? Reach out.
      </p>
      <a
        href={`mailto:${site.email}`}
        className="mt-8 inline-block rounded-full bg-teal-600 px-6 py-3 font-medium text-white transition-colors hover:bg-teal-500"
      >
        Say hello
      </a>
    </section>
  );
}
