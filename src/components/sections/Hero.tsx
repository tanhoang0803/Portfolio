import { Download } from "lucide-react";
import VissanDiagram from "./VissanDiagram";

export default function Hero() {
  return (
    <section id="hero" className="on-blueprint bg-blueprint text-white pt-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto py-14 lg:py-20 grid lg:grid-cols-[1fr_420px] gap-14 lg:gap-20 items-center">
        <div>
          <h1 className="text-[2.5rem] sm:text-6xl font-bold leading-[1.05] tracking-tight">
            Tan Hoang is a junior <span className="whitespace-nowrap">full-stack</span> engineer who thinks in systems.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-white/90 max-w-[52ch]">
            At VISSAN, a Vietnamese meat producer, I maintain the C# and SQL
            Server systems behind daily operations and built the company&apos;s
            export website. I&apos;m working toward enterprise
            infrastructure architecture, and I&apos;m open to full-time and
            freelance work.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn bg-white text-blueprint hover:bg-slate-200">
              See projects
            </a>
            <a
              href="/resume/TanQHoang_Resume_EN.pdf"
              download="TanQHoang_Resume_EN.pdf"
              className="btn border border-white/70 hover:bg-white/10"
            >
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
          </div>
        </div>
        <div className="max-w-[420px]">
          <VissanDiagram />
        </div>
      </div>
    </section>
  );
}
