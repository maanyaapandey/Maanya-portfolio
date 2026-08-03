import type { Metadata } from "next";
import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";
import PlaceholderFrame from "@/components/ui/PlaceholderFrame";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/content/profile";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <section className="section">
      <div className="container-content">
        <SectionHeading label="About" title="Hi, I'm Maanya." />
        <div className="grid gap-12 lg:grid-cols-[1fr_20rem]">
          <div className="space-y-6">
            <Reveal>
              <p className="text-body max-w-prose text-muted">
                I&apos;m an incoming Electrical Engineering student at San José
                State University, drawn to the layer of technology where
                software meets the physical world — AI, embedded systems,
                robotics, and the semiconductors underneath all of it.
              </p>
            </Reveal>
            <Reveal>
              <p className="text-body max-w-prose text-muted">
                I&apos;ve spent the last five years building: 30+ engineering
                prototypes, 100+ CAD models in Onshape and AutoCAD, and Arduino
                firmware driving servos, motors, and sensors across dozens of
                hardware projects — an automated crane, a hydroponics system, a
                conveyor belt, a sunrise alarm, and more, fabricated with CNC
                machining, laser cutting, and 3D printing.
              </p>
            </Reveal>
            <Reveal>
              <p className="text-body max-w-prose text-muted">
                In parallel, I learned to think like a founder. Four years of
                DECA competition — three-time ICDC qualifier, four-time State
                Finalist — took me from my first business plan (Booke, 2023)
                through TherpAI (2025) and AIvance (2026). And with SERANIA, an
                independent handmade jewelry line, I ran the whole loop myself:
                product, pricing, marketing, fulfillment, and $1,500+ in
                revenue in one month.
              </p>
            </Reveal>
            <Reveal>
              <p className="text-body max-w-prose text-muted">
                The thread through all of it: I want to understand things deeply
                enough to build them — from the business case down to the
                hardware. This site is where that work lives as it grows.
              </p>
            </Reveal>
            <Reveal>
              <ul className="flex flex-wrap gap-3 pt-4">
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
          <Reveal delay={0.15}>
            <Parallax amount={28}>
              <PlaceholderFrame
                label="Portrait — Maanya Pandey (awaiting uploaded photo)"
                aspect="aspect-[4/5]"
              />
            </Parallax>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
