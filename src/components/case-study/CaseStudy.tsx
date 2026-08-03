import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import ScrollFade from "@/components/motion/ScrollFade";
import PlaceholderFrame from "@/components/ui/PlaceholderFrame";
import ScrollProgress from "@/components/motion/ScrollProgress";
import HeroScene from "@/components/hero-scenes/HeroScene";
import { projects, type Project } from "@/content/projects";

export default function CaseStudy({ project }: { project: Project }) {
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <article>
      <ScrollProgress />

      {/* Cinematic scroll-driven hero sequence — unique per project */}
      <HeroScene
        project={{
          slug: project.slug,
          name: project.name,
          tagline: project.tagline,
          category: project.category,
          year: project.year,
          team: project.team,
        }}
      />

      {/* Key facts */}
      <section className="section pb-0 pt-16">
        <div className="container-wide">
          <Reveal>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
              {project.facts.map((f) => (
                <div key={f.label} className="surface-luminous p-6">
                  <dt className="text-label">{f.label}</dt>
                  <dd className="mt-2 font-medium text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Narrative sections */}
      {project.sections.map((s, sIdx) => (
        <section key={s.id} id={s.id} className="section border-t border-line">
          <div className="container-content grid gap-8 lg:grid-cols-[16rem_1fr]">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-label mb-2">
                {String(sIdx + 1).padStart(2, "0")}
              </p>
              <h2 className="text-h3 text-ink">{s.heading}</h2>
            </Reveal>
            <ScrollFade>
              <div className="space-y-5">
                {s.paragraphs.map((p, i) => (
                  <p key={i} className="text-body max-w-prose text-muted">
                    {p}
                  </p>
                ))}
              </div>
            </ScrollFade>
          </div>
        </section>
      ))}

      {/* Gallery — wide */}
      <section className="section border-t border-line">
        <div className="container-wide">
          <Reveal>
            <h2 className="text-h3 mb-10 text-ink">Gallery</h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            <ScrollFade scale>
              <PlaceholderFrame label={`${project.name} — interface mockup / plan visual 1`} />
            </ScrollFade>
            <ScrollFade scale>
              <PlaceholderFrame label={`${project.name} — interface mockup / plan visual 2`} />
            </ScrollFade>
          </div>
        </div>
      </section>

      {/* Videos & downloads */}
      <section className="section border-t border-line">
        <div className="container-content grid gap-10 lg:grid-cols-2">
          <ScrollFade scale>
            <h2 className="text-h3 mb-6 text-ink">Videos</h2>
            <PlaceholderFrame label={`${project.name} — demo / pitch video embed (awaiting video)`} />
          </ScrollFade>
          <Reveal delay={0.1}>
            <h2 className="text-h3 mb-6 text-ink">Downloads & Documentation</h2>
            <ul className="space-y-3 text-body">
              <li>
                <a
                  href={project.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-line bg-surface p-4 text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <span>{project.pdfLabel}</span>
                  <span aria-hidden>↓</span>
                </a>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Next project */}
      <section className="section border-t border-line">
        <div className="container-content">
          <Reveal>
            <p className="text-label mb-3">Next Project</p>
            <Link
              href={`/projects/${next.slug}`}
              className="text-h2 text-ink transition-colors hover:text-accent"
            >
              {next.name} →
            </Link>
          </Reveal>
        </div>
      </section>
    </article>
  );
}
