"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp, fade } from "@/lib/motion";

type Props = {
  children: ReactNode;
  /** Delay in seconds before the reveal starts. */
  delay?: number;
  className?: string;
};

/** Scroll-triggered reveal. Collapses to a plain fade under reduced motion. */
export default function Reveal({ children, delay = 0, className }: Props) {
  const reduced = useReducedMotion();
  const variants = reduced ? fade : fadeUp;

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
