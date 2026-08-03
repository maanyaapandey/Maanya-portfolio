"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import type { SceneProject } from "./HeroScene";

/** Scene finale: editorial title + introduction, crossfading in over the last beat. */
export default function TitleBlock({
  p,
  project,
  note,
  cta,
}: {
  p: MotionValue<number>;
  project: SceneProject;
  note?: string;
  cta?: string;
}) {
  const opacity = useTransform(p, [0.8, 0.93], [0, 1]);
  const y = useTransform(p, [0.8, 0.93], [36, 0]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
    >
      <p className="text-label mb-4">
        {project.category} · {project.year}
      </p>
      <h1 className="text-display text-gradient">{project.name}</h1>
      <p className="text-body mt-6 max-w-prose text-muted">{project.tagline}</p>
      <p className="mt-4 text-sm text-muted">{project.team}</p>
      {note && (
        <p className="mt-6 max-w-md text-xs uppercase tracking-widest text-muted">
          {note}
        </p>
      )}
      {cta && (
        <a
          href="#overview"
          className="mt-8 rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
        >
          {cta}
        </a>
      )}
    </motion.div>
  );
}
