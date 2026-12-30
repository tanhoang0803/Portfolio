import { useEffect, useState, type RefObject } from "react";

/** Reports when a WebGL effect may load (motion allowed, near the viewport) and whether it is on screen. */
export function useEffectGate(ref: RefObject<HTMLElement | null>, query = "all") {
  const [allowed, setAllowed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!document.createElement("canvas").getContext("webgl2")) return;
    const media = window.matchMedia(`${query} and (prefers-reduced-motion: no-preference)`);
    const sync = () => setAllowed(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [query]);

  useEffect(() => {
    if (!allowed || !ref.current) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        // Wait until first paint and hydration are done before fetching the shader code.
        if (entry.isIntersecting && !timer) timer = window.setTimeout(() => setMounted(true), 600);
      },
      { rootMargin: "100px" }
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [allowed, ref]);

  return { mounted: allowed && mounted, visible };
}
