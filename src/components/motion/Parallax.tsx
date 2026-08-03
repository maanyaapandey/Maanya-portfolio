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
  /** Max vertical drift in px. Keep subtle (24–48). */
  amount?: number;
};

/**
 * Subtle scroll-linked parallax drift. For full-bleed imagery, place inside
 * an `overflow-hidden` parent and give the child a slight scale so edges
 * never reveal. Disabled under prefers-reduced-motion.
 */
export default function Parallax({ children, className, amount = 36 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [amount, -amount]);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}
