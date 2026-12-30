"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { useEffectGate } from "./useEffectGate";

const GradientScene = dynamic(() => import("./GradientScene"), { ssr: false });

export default function HeroGradient() {
  const ref = useRef<HTMLDivElement>(null);
  const { mounted, visible } = useEffectGate(ref, "(min-width: 1024px)");

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0 -z-10 pointer-events-none">
      {mounted && <GradientScene playing={visible} />}
    </div>
  );
}
