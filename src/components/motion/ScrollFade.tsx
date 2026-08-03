"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

type Props = {
  children: ReactNode;
  className?: string;
  /** Adds a subtle scale-in. Use for imagery only — never on sticky elements. */
  scale?: boolean;
  /** Also dim the element as it scrolls out the top. Default true. */
  fadeOut?: boolean;
};

/**
 * Scroll-linked fade: opacity is tied continuously to scroll position,
 * so content emerges from the dark as it enters the viewport and dims
 * as it leaves — the cinematic Apple-style treatment.
 * Falls back to fully-visible static content under prefers-reduced-motion.
 */
export default function ScrollFade({
  children,
  className,
  scale = false,
  fadeOut = true,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    fadeOut ? [0, 0.22, 0.78, 1] : [0, 0.22, 1, 1],
    fadeOut ? [0, 1, 1, 0] : [0, 1, 1, 1],
  );
  const scaleValue = useTransform(scrollYProgress, [0, 0.25], [0.965, 1]);

  if (reduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={scale ? { opacity, scale: scaleValue } : { opacity }}
    >
      {children}
    </motion.div>
  );
}
