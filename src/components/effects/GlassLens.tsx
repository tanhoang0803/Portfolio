"use client";

import { useEffect, useRef } from "react";
import type { LiquidGlass } from "liquid-glass-js";

const SIZE = 200;

/** Lets a mouse user inspect the image through a glass lens. Touch and keyboard users just see the image. */
export default function GlassLens({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const image = el?.querySelector("img");
    if (!el || !image) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let lens: LiquidGlass | null = null;
    let inside = false;
    let x = 0;
    let y = 0;

    const move = (e: PointerEvent) => {
      x = e.clientX - SIZE / 2;
      y = e.clientY - SIZE / 2;
      lens?.moveTo(x, y);
    };
    const enter = async (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      inside = true;
      move(e);
      const { LiquidGlass: Glass } = await import("liquid-glass-js");
      if (!inside || lens) return;
      lens = new Glass({
        background: image,
        draggable: false,
        zIndex: 10,
        width: SIZE,
        height: SIZE,
        radius: SIZE / 2,
        depth: SIZE * 0.4,
        scale: 24,
        curvature: 1.4,
        chroma: 0,
        x,
        y,
      });
    };
    const leave = () => {
      inside = false;
      lens?.destroy();
      lens = null;
    };

    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      leave();
    };
  }, []);

  return <div ref={ref}>{children}</div>;
}
