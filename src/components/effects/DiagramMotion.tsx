"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, DrawSVGPlugin, ScrollTrigger);

const FLOW = ["sources", "feed", "site", "ask", "quote", "handoff", "dashboard"];
const NO_REDUCE = "(prefers-reduced-motion: no-preference)";

export default function DiagramMotion({ className, children }: { className: string; children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const play = (layout: "wide" | "narrow") => {
        const svg = root.current?.querySelector<SVGElement>(`[data-layout="${layout}"]`);
        if (!svg) return;
        const q = gsap.utils.selector(svg);

        const tl = gsap.timeline({
          defaults: { duration: 0.4, ease: "power3.out" },
          scrollTrigger: { trigger: svg, start: "top 75%", once: true },
        });
        FLOW.forEach((step) => {
          const lines = q(`[data-step="${step}"] [data-line]`);
          if (lines.length) {
            tl.from(lines, { drawSVG: 0, duration: 0.3 }, ">-0.1").from(
              q(`[data-step="${step}"] [data-head]`),
              { opacity: 0, duration: 0.1 },
              ">-0.1"
            );
          } else {
            // Boxes start dimmed, not hidden, so the panel never looks empty.
            tl.from(q(`[data-step="${step}"]`), { opacity: 0.25, stagger: 0.08 }, ">-0.1");
          }
        });
      };

      const mm = gsap.matchMedia();
      mm.add(`(min-width: 768px) and ${NO_REDUCE}`, () => play("wide"));
      mm.add(`(max-width: 767.98px) and ${NO_REDUCE}`, () => play("narrow"));
    },
    { scope: root }
  );

  return (
    <figure ref={root} className={className}>
      {children}
    </figure>
  );
}
