import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <Navbar />
      <Hero />
      <About />

      {/* Light region (Skills → Footer) over one shared flowing-line backdrop */}
      <div className="relative isolate bg-[#f4f5f7] text-zinc-900">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="sticky top-0 h-screen w-full overflow-hidden">
            <div className="absolute inset-0 bg-[url('/lines.svg')] bg-cover bg-center opacity-60" />
            <div className="absolute -right-10 top-0 h-80 w-96 rounded-full bg-teal-300/20 blur-3xl" />
          </div>
        </div>

        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
