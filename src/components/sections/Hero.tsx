import Image from "next/image";
import { Download } from "lucide-react";
import HeroGradient from "@/components/effects/HeroGradient";

const FACTS = [
  { label: "Now", value: "Software Developer at VISSAN" },
  { label: "Based in", value: "Ho Chi Minh City, Vietnam" },
  { label: "Previously", value: "Infosys, RBC and TD Bank" },
];

export default function Hero() {
  return (
    <section id="hero" className="on-blueprint relative isolate overflow-hidden bg-blueprint text-white pt-16 px-4 sm:px-6">
      <HeroGradient />
      <div className="page-grid gap-y-8 items-center pt-12 pb-12 lg:pt-20 lg:pb-16">
        <div className="col-aside lg:order-last">
          <Image
            src="/avatar.jpg"
            alt="Portrait of Tan Hoang"
            width={895}
            height={1200}
            priority
            sizes="(min-width: 1024px) 392px, 128px"
            className="w-32 lg:w-full aspect-square lg:aspect-[4/5] object-cover object-top rounded"
          />
        </div>
        <div className="col-lead lg:pr-8">
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold leading-[1.08] tracking-tight">
            Tan Hoang is a junior <span className="whitespace-nowrap">full-stack</span> engineer who thinks in systems.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-white/90 max-w-[58ch]">
            At VISSAN, a Vietnamese meat producer, I maintain the C# and SQL Server
            systems behind daily operations and built the company&apos;s export
            website. I&apos;m working toward enterprise infrastructure architecture,
            and I&apos;m open to full-time and freelance work.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn bg-white text-blueprint hover:bg-slate-200">
              See my work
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
      </div>
      <dl className="page-grid gap-y-5 border-t border-white/30 py-6 lg:py-8">
        {FACTS.map(({ label, value }) => (
          <div key={label} className="sm:!col-span-4">
            <dt className="text-sm text-white/80">{label}</dt>
            <dd className="mt-1 font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
