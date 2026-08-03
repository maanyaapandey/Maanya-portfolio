import type { Metadata } from "next";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/content/profile";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container-content">
        <SectionHeading label="Get in Touch" title="Contact" />
        <Reveal>
          <p className="text-body max-w-prose text-muted">
            For research opportunities, collaborations, or anything else — the
            fastest way to reach me is email.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <a
            href={`mailto:${profile.email}`}
            className="mt-10 inline-block rounded-full bg-accent px-8 py-4 text-lg font-medium text-white transition-colors hover:bg-accent-hover"
          >
            {profile.email}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
