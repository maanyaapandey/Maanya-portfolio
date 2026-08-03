import type { Metadata } from "next";
import ScrollFade from "@/components/motion/ScrollFade";
import SectionHeading from "@/components/ui/SectionHeading";
import { resume } from "@/content/resume";

export const metadata: Metadata = { title: "Leadership & Awards" };

const entries = [
  {
    period: "4 Years",
    title: "DECA — Competitor & Business Plan Author",
    body: "Four years of competitive entrepreneurship: writing complete startup business plans (Booke, TherpAI, AIvance), building financial models with revenue projections and break-even analysis, and presenting live to judging panels under time pressure. Qualified for DECA's International Career Development Conference (ICDC) three times; four-time State Finalist.",
  },
  {
    period: "Founder",
    title: "SERANIA — Independent Business",
    body: "Conceived, designed, and produced an original handmade bracelet product line from concept to finished inventory — setting pricing, managing production costs, marketing the line, and handling fulfillment. Generated $1,500+ in revenue within one month.",
  },
  {
    period: "Ambassador",
    title: "EPIC STEM Ambassador & Peer Tutor",
    body: "Represented EPIC, a state-certified STEM ambassador program, mentoring middle-school students and tutoring peers.",
  },
  {
    period: "Fabricator",
    title: "STEM Makerspace Fabricator",
    body: "Manufactured CNC- and laser-cut components in a school makerspace, applying hands-on fabrication skills to independent builds.",
  },
];

export default function LeadershipPage() {
  return (
    <section className="section">
      <div className="container-content">
        <SectionHeading label="Recognition" title="Leadership & Awards" gold />

        <div className="flex flex-col divide-y divide-line border-y border-line">
          {entries.map((e) => (
            <ScrollFade key={e.title}>
              <div className="grid gap-2 py-10 lg:grid-cols-[10rem_1fr]">
                <p className="text-label !text-gold">{e.period}</p>
                <div>
                  <h2 className="text-h3 text-ink">{e.title}</h2>
                  <p className="text-body mt-3 max-w-prose text-muted">{e.body}</p>
                </div>
              </div>
            </ScrollFade>
          ))}
        </div>

        <ScrollFade>
          <h2 className="text-h3 mb-8 mt-20 text-ink">Awards & Honors</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {resume.awards.map((a) => (
              <li
                key={a}
                className="surface-luminous rounded-xl border border-line p-5 text-body text-ink"
              >
                <span className="mr-3 text-gold">◆</span>
                {a}
              </li>
            ))}
          </ul>
        </ScrollFade>
      </div>
    </section>
  );
}
