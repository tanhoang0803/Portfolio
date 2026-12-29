import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import Education from "@/components/sections/Education";
import About from "@/components/sections/About";
import Learning from "@/components/sections/Learning";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="[&>section:first-child>.page-grid]:border-t-0">
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <About />
        <Learning />
        <Contact />
      </div>
    </>
  );
}
