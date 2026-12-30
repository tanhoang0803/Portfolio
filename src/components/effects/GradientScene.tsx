"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ShaderGradient, ShaderGradientCanvas } from "@shadergradient/react";

gsap.registerPlugin(useGSAP);

export default function GradientScene({ playing }: { playing: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.from(root.current, { opacity: 0, duration: 1.2, delay: 0.4, ease: "power1.out" });
  });

  return (
    <div ref={root} className="absolute inset-0">
      <ShaderGradientCanvas pixelDensity={1} fov={45} pointerEvents="none" style={{ position: "absolute", inset: 0 }}>
        <ShaderGradient
          control="props"
          type="waterPlane"
          animate={playing ? "on" : "off"}
          lightType="3d"
          brightness={1}
          grain="off"
          color1="#1e46c4"
          color2="#1a3aa8"
          color3="#0f2460"
          reflection={0.1}
          uSpeed={0.12}
          uStrength={1.3}
          uDensity={1.1}
          uFrequency={5.5}
          cAzimuthAngle={180}
          cPolarAngle={90}
          cDistance={3.6}
          cameraZoom={1}
          positionX={0}
          positionY={0}
          positionZ={0}
          rotationX={0}
          rotationY={10}
          rotationZ={50}
          enableTransition={false}
        />
      </ShaderGradientCanvas>
    </div>
  );
}
