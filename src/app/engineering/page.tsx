import type { Metadata } from "next";
import Reveal from "@/components/motion/Reveal";
import ScrollFade from "@/components/motion/ScrollFade";
import SectionHeading from "@/components/ui/SectionHeading";
import PlaceholderFrame from "@/components/ui/PlaceholderFrame";
import { resume } from "@/content/resume";

export const metadata: Metadata = { title: "Engineering" };

const areas = [
  {
    name: "Embedded Systems & Firmware",
    note: "Five-plus years programming Arduino — writing firmware that controls servos, motors, and sensors across 30+ hardware-integrated projects. The work is iterative by nature: writing, testing, and correcting logic from first prototype to final build, with sensor integration spanning temperature, light, soil moisture, accelerometer, and touch.",
  },
  {
    name: "Electronics & Hardware",
    note: "Hands-on circuit work from the breadboard up: motors, servos, relays, transistors, and Bluetooth modules, wired and debugged across dozens of physical builds. 30+ engineering prototypes fabricated to date, 15+ of them self-initiated.",
  },
  {
    name: "CAD & Fabrication",
    note: "100+ CAD models built in Onshape and AutoCAD, manufactured into real parts through CNC machining, laser cutting, and 3D printing — including production work as a fabricator in a school STEM makerspace.",
  },
  {
    name: "AI",
    note: "My path into AI has been through products: AIvance's adaptive tutoring engine and TherpAI's therapist-supervised support model were both exercises in asking what AI should do for a specific person — and where it needs a human in the loop. At SJSU, the goal is to bring this together with embedded hardware.",
  },
  {
    name: "Robotics & Automation",
    note: "The crane and conveyor-belt builds below are where my electronics, firmware, and mechanical design meet: machines that sense, decide, and move. Robotics is the discipline where everything on this page converges, and a major reason I chose electrical engineering.",
  },
];

export default function EngineeringPage() {
  return (
    <section className="section">
      <div className="container-content">
        <SectionHeading label="Technical Work" title="Engineering" />
        <Reveal>
          <p className="text-body mb-14 max-w-prose text-muted">
            Five years of designing, programming, and fabricating — 30+
            prototypes, 100+ CAD models, and a habit of building things end to
            end, from firmware to finished hardware.
          </p>
        </Reveal>

        <div className="flex flex-col divide-y divide-line border-y border-line">
          {areas.map((a) => (
            <ScrollFade key={a.name}>
              <div className="grid gap-2 py-10 lg:grid-cols-[16rem_1fr]">
                <h2 className="text-h3 text-ink">{a.name}</h2>
                <p className="text-body max-w-prose text-muted">{a.note}</p>
              </div>
            </ScrollFade>
          ))}
        </div>

        <ScrollFade>
          <h2 className="text-h3 mb-10 mt-20 text-ink">Selected Builds</h2>
        </ScrollFade>
        <div className="grid gap-6 sm:grid-cols-2">
          {resume.projects.map((p) => (
            <ScrollFade key={p.name} scale>
              <div className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6">
                <PlaceholderFrame
                  label={`${p.name} — build photo (awaiting photo)`}
                  aspect="aspect-video"
                  className="mb-5"
                />
                <h3 className="text-body font-semibold text-ink">{p.name}</h3>
                <p className="mt-1 text-sm text-accent">{p.tools}</p>
                <ul className="mt-3 space-y-2">
                  {p.bullets.map((b) => (
                    <li key={b} className="text-sm text-muted">
                      — {b}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollFade>
          ))}
        </div>
        <ScrollFade>
          <p className="mt-8 text-sm text-muted">{resume.additionalProjects}</p>
        </ScrollFade>
      </div>
    </section>
  );
}
