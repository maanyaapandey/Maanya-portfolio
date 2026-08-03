import type { Metadata } from "next";
import Reveal from "@/components/motion/Reveal";
import ScrollFade from "@/components/motion/ScrollFade";
import SectionHeading from "@/components/ui/SectionHeading";
import { resume } from "@/content/resume";

export const metadata: Metadata = { title: "Resume" };

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <ScrollFade>
      <div className="grid gap-4 border-t border-line py-12 lg:grid-cols-[16rem_1fr]">
        <h2 className="text-h3 text-ink">{title}</h2>
        <div>{children}</div>
      </div>
    </ScrollFade>
  );
}

export default function ResumePage() {
  return (
    <section className="section">
      <div className="container-content">
        <SectionHeading label="Experience" title="Resume" />

        <Reveal>
          <p className="text-body mb-6 max-w-prose text-muted">{resume.summary}</p>
          <a
            href="/docs/Maanya_Pandey_Resume.pdf"
            className="mb-14 inline-block rounded-full bg-accent px-7 py-3 font-medium text-white transition-colors hover:bg-accent-hover"
          >
            Download PDF
          </a>
        </Reveal>

        <Block title="Education">
          <p className="text-body font-medium text-ink">{resume.education.school}</p>
          <p className="text-body text-muted">{resume.education.degree}</p>
          <p className="mt-1 text-sm text-muted">{resume.education.graduation}</p>
        </Block>

        <Block title="Engineering Experience">
          {resume.experience.map((e) => (
            <div key={e.role}>
              <div className="flex flex-wrap items-baseline gap-x-3">
                <h3 className="text-body font-semibold text-ink">{e.role}</h3>
                <span className="text-sm text-accent">{e.period}</span>
              </div>
              <ul className="mt-3 space-y-2">
                {e.bullets.map((b) => (
                  <li key={b} className="text-body max-w-prose text-muted">
                    — {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Block>

        <Block title="Selected Projects">
          <div className="space-y-8">
            {resume.projects.map((p) => (
              <div key={p.name}>
                <h3 className="text-body font-semibold text-ink">{p.name}</h3>
                <p className="mt-1 text-sm text-muted">{p.tools}</p>
                <ul className="mt-2 space-y-2">
                  {p.bullets.map((b) => (
                    <li key={b} className="text-body max-w-prose text-muted">
                      — {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="text-sm text-muted">{resume.additionalProjects}</p>
          </div>
        </Block>

        <Block title="Technical Skills">
          <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {resume.skills.map((s) => (
              <div key={s.area}>
                <dt className="font-medium text-ink">{s.area}</dt>
                <dd className="mt-0.5 text-sm text-muted">{s.detail}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block title="Leadership & Entrepreneurship">
          <div className="space-y-8">
            {resume.leadership.map((l) => (
              <div key={l.role}>
                <h3 className="text-body font-semibold text-ink">{l.role}</h3>
                <ul className="mt-2 space-y-2">
                  {l.bullets.map((b) => (
                    <li key={b} className="text-body max-w-prose text-muted">
                      — {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Awards & Honors">
          <ul className="space-y-2">
            {resume.awards.map((a) => (
              <li key={a} className="text-body text-muted">
                <span className="mr-2 text-gold">◆</span>
                {a}
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Certifications">
          <ul className="space-y-2">
            {resume.certifications.map((c) => (
              <li key={c} className="text-body text-muted">
                {c}
              </li>
            ))}
          </ul>
        </Block>
      </div>
    </section>
  );
}
