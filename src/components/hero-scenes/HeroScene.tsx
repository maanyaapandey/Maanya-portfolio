"use client";

import { useReducedMotion } from "framer-motion";
import BookeScene from "./BookeScene";
import TherpaiScene from "./TherpaiScene";
import AivanceScene from "./AivanceScene";

export type SceneProject = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  year: string;
  team: string;
};

/** Static reduced-motion fallback: the story's poster frame. */
function PosterHero({ project }: { project: SceneProject }) {
  return (
    <section className="dark relative flex min-h-[70svh] items-center overflow-hidden bg-bg">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 45% at 50% 45%, rgba(46,107,255,0.12) 0%, transparent 70%)",
        }}
      />
      <div className="container-wide w-full px-6 text-center">
        <p className="text-label mb-5">
          {project.category} · {project.year}
        </p>
        <h1 className="text-display text-gradient">{project.name}</h1>
        <p className="text-body mx-auto mt-7 max-w-prose text-muted">{project.tagline}</p>
        <p className="mt-4 text-sm text-muted">{project.team}</p>
      </div>
    </section>
  );
}

/**
 * Dispatches the right cinematic scroll-driven hero scene per project.
 * Falls back to a static poster under prefers-reduced-motion.
 */
export default function HeroScene({ project }: { project: SceneProject }) {
  const reduced = useReducedMotion();
  if (reduced) return <PosterHero project={project} />;

  switch (project.slug) {
    case "booke":
      return <BookeScene project={project} />;
    case "therpai":
      return <TherpaiScene project={project} />;
    case "aivance":
      return <AivanceScene project={project} />;
    default:
      return <PosterHero project={project} />;
  }
}
