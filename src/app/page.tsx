import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import ScrollFade from "@/components/motion/ScrollFade";
import Parallax from "@/components/motion/Parallax";
import SapphireDust from "@/components/motion/SapphireDust";
import PlaceholderFrame from "@/components/ui/PlaceholderFrame";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectRow from "@/components/sections/ProjectRow";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export default function Home() {
  return (
    <>
      {/* Hero — full-viewport, cinematic */}
      <section className="section relative flex min-h-[88svh] items-center overflow-hidden">
        <SapphireDust />
        <div className="container-wide grid w-full items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Reveal>
              <p className="text-label mb-4">
                Electrical Engineering · San José State University
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="text-display text-gradient">Maanya Pandey</h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-body mt-6 max-w-prose text-muted">
                {profile.tagline}
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/projects"
                  className="rounded-full bg-accent px-7 py-3 font-medium text-white shadow-[0_0_28px_-6px_var(--accent)] transition-all hover:bg-accent-hover hover:shadow-[0_0_36px_-4px_var(--accent)]"
                >
                  View Projects
                </Link>
                <a
                  href={`mailto:${profile.email}`}
                  className="rounded-full border border-line px-7 py-3 font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Get in Touch
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <Parallax amount={28}>
              <PlaceholderFrame
                label="Portrait — Maanya Pandey (awaiting uploaded photo)"
                aspect="aspect-[4/5]"
              />
            </Parallax>
          </Reveal>
        </div>
      </section>

      {/* Interests */}
      <section className="section pt-0">
        <div className="container-wide">
          <Reveal>
            <ul className="flex flex-wrap gap-3">
              {profile.interests.map((i) => (
                <li
                  key={i}
                  className="rounded-full border border-line bg-surface px-5 py-2 text-sm text-muted"
                >
                  {i}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Full-bleed cinematic band — parallax inside a clipped frame */}
      <section className="w-full overflow-hidden">
        <ScrollFade>
          <Parallax amount={44}>
            <PlaceholderFrame
              label="Full-width cinematic visual — hardware / workspace photograph (awaiting asset)"
              aspect="aspect-[21/9]"
              className="!rounded-none scale-[1.08] border-x-0"
            />
          </Parallax>
        </ScrollFade>
      </section>

      {/* Featured projects */}
      <section className="section border-t border-line">
        <div className="container-wide">
          <SectionHeading label="Selected Work" title="Projects" />
          <div className="flex flex-col gap-20">
            {projects.map((p, idx) => (
              <ProjectRow key={p.slug} project={p} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
