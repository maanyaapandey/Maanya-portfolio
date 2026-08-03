"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useScroll, type MotionValue } from "framer-motion";

type Props = {
  /** Scroll distance of the scene in viewport-heights (desktop). */
  heightVh?: number;
  /** Scene content receives scrubbed progress (0..1) and a `simple` flag for mobile. */
  children: (progress: MotionValue<number>, simple: boolean) => ReactNode;
};

/**
 * Sticky full-screen scene scaffold. The outer track provides scroll
 * distance; the inner viewport stays pinned while `progress` scrubs 0→1.
 * Scenes force the midnight palette via the `dark` class so choreography
 * reads identically in both themes. Mobile gets a shorter track and a
 * `simple` flag so scenes can drop expensive layers.
 */
export default function SceneShell({ heightVh = 380, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [simple, setSimple] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setSimple(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setSimple(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <div
      ref={ref}
      style={{ height: `${simple ? Math.round(heightVh * 0.65) : heightVh}svh` }}
      className="dark relative"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-bg">
        {children(scrollYProgress, simple)}
      </div>
    </div>
  );
}
