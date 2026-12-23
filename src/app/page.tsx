import Navbar from "@/components/layout/Navbar";
import ThemeToggle from "@/components/layout/ThemeToggle";
import ScrollSlides from "@/components/layout/ScrollSlides";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-[#121316] dark:text-zinc-100">
      <ScrollSlides />
      <Navbar />
      <ThemeToggle />
      <Hero />
      <About />

      {/* Light region (Education → Footer) over one shared flowing-line backdrop */}
      <div className="relative isolate overflow-x-clip bg-[#f4f5f7] text-zinc-900 dark:bg-[#121316] dark:text-zinc-100">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="sticky top-0 h-screen w-full overflow-hidden">
            <div className="absolute inset-0 bg-[url('/lines.svg')] bg-cover bg-center opacity-60" />
            <div className="absolute -right-10 top-0 h-80 w-96 rounded-full bg-teal-300/20 blur-3xl dark:bg-teal-500/10" />
          </div>
        </div>

        <Education />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
