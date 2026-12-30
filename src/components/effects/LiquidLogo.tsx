"use client";

import { useRef } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useEffectGate } from "./useEffectGate";

const LiquidMetal = dynamic(() => import("@paper-design/shaders-react").then((m) => m.LiquidMetal), { ssr: false });

export default function LiquidLogo() {
  const ref = useRef<HTMLDivElement>(null);
  const { mounted, visible } = useEffectGate(ref);

  return (
    <div ref={ref} className="relative size-40 lg:size-56 overflow-hidden rounded bg-[#0f172a]">
      {mounted ? (
        <LiquidMetal
          role="img"
          aria-label="TH logo"
          className="absolute inset-0"
          style={{ width: "100%", height: "100%" }}
          image="/th-mark.svg"
          colorBack="#0f172a"
          colorTint="#7dd3fc"
          speed={visible ? 0.5 : 0}
          scale={0.72}
          repetition={2}
          softness={0.15}
          shiftRed={0.15}
          shiftBlue={0.25}
          distortion={0.07}
          contour={0.4}
          angle={70}
        />
      ) : (
        <Image src="/TH.png" alt="TH logo" fill sizes="224px" />
      )}
    </div>
  );
}
