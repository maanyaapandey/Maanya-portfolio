import type { Metadata } from "next";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = { title: "Insights" };

export default function InsightsPage() {
  return (
    <section className="section">
      <div className="container-content">
        <SectionHeading label="Writing" title="Insights" />
        <Reveal>
          <p className="text-body max-w-prose text-muted">
            Essays and notes on engineering, AI, and building things — the
            first pieces are on their way. Each will live on its own page,
            designed with the same care as the rest of the site.
          </p>
          <p className="mt-6 text-sm text-muted">
            [NOTE — Maanya&apos;s existing writing will be published here once
            the pieces are uploaded.]
          </p>
        </Reveal>
      </div>
    </section>
  );
}
