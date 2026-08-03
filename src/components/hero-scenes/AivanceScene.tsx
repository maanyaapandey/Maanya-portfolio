"use client";

/**
 * AIVANCE — cinematic hero sequence.
 * A student at a desk in a dark calm room opens a laptop; the screen's
 * glow illuminates the space; as the user scrolls, organized academic
 * layers emerge from the screen one at a time — assignments, deadlines,
 * tutoring, study plans, grade insights, LMS sync — arranged spatially
 * around the student. Ends on the AIvance title and a case-study CTA.
 *
 * The figure, desk, laptop, light, and panels are drawn as one integrated
 * scene (SVG + CSS) — no stock cut-outs.
 *
 * Replaceable assets (drop in /public/images/scenes/ and swap the SVG):
 *   aivance-student-desk.png, aivance-dashboard-ui.png
 */

import { motion, useTransform, type MotionValue } from "framer-motion";
import SceneShell from "./SceneShell";
import TitleBlock from "./TitleBlock";
import type { SceneProject } from "./HeroScene";

const PANELS = [
  { label: "Assignments", sub: "Auto-imported from your LMS", x: "-34vw", y: "-24svh" },
  { label: "Deadlines", sub: "Smart prioritization", x: "34vw", y: "-24svh" },
  { label: "AI Tutoring", sub: "24/7, curriculum-aligned", x: "-38vw", y: "-2svh" },
  { label: "Study Plans", sub: "Adaptive time blocking", x: "38vw", y: "-2svh" },
  { label: "Grade Insights", sub: "Predictive improvement", x: "-30vw", y: "20svh" },
  { label: "LMS Sync", sub: "Classroom · Canvas · Schoology", x: "30vw", y: "20svh" },
];

/* One interface layer emerging from the screen and settling into place. */
function Panel({
  p,
  index,
  label,
  sub,
  x,
  y,
}: {
  p: MotionValue<number>;
  index: number;
  label: string;
  sub: string;
  x: string;
  y: string;
}) {
  const start = 0.34 + index * 0.07;
  const opacity = useTransform(p, [start, start + 0.07, 0.86, 0.96], [0, 1, 1, 0]);
  const px = useTransform(p, [start, start + 0.12], ["0vw", x]);
  const py = useTransform(p, [start, start + 0.12], ["6svh", y]);
  const scale = useTransform(p, [start, start + 0.12], [0.6, 1]);

  return (
    <motion.div
      style={{ opacity, x: px, y: py, scale }}
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
    >
      <div className="surface-luminous w-44 rounded-xl border border-line p-4 shadow-[0_0_30px_-8px_rgba(46,107,255,0.35)] sm:w-52">
        <div className="mb-2 flex items-center gap-2">
          <div className="h-1.5 w-1.5 rounded-full bg-accent" />
          <p className="text-xs font-semibold uppercase tracking-wider text-ink">{label}</p>
        </div>
        <p className="text-xs text-muted">{sub}</p>
        <div className="mt-3 space-y-1.5">
          <div className="h-1 w-full rounded-full bg-line" />
          <div className="h-1 w-2/3 rounded-full bg-line" />
        </div>
      </div>
    </motion.div>
  );
}

/* Information-flow line from the screen toward a panel. */
function FlowLine({ p, index, x2, y2 }: { p: MotionValue<number>; index: number; x2: number; y2: number }) {
  const start = 0.34 + index * 0.07;
  const pathLength = useTransform(p, [start, start + 0.1], [0, 1]);
  const opacity = useTransform(p, [start, start + 0.08, 0.86, 0.96], [0, 0.35, 0.35, 0]);
  return (
    <motion.path
      d={`M 500 560 Q ${(500 + x2) / 2} ${y2 - 40} ${x2} ${y2}`}
      fill="none"
      stroke="var(--accent)"
      strokeWidth="1"
      style={{ pathLength, opacity }}
    />
  );
}

export default function AivanceScene({ project }: { project: SceneProject }) {
  return (
    <SceneShell heightVh={420}>
      {(p, simple) => <Scene p={p} simple={simple} project={project} />}
    </SceneShell>
  );
}

function Scene({
  p,
  simple,
  project,
}: {
  p: MotionValue<number>;
  simple: boolean;
  project: SceneProject;
}) {
  // Laptop lid opens (rotateX 88° → 0°), then the screen light grows
  const lidRot = useTransform(p, [0.06, 0.24], [88, 0]);
  const glow = useTransform(p, [0.16, 0.34], [0, 1]);
  const roomLight = useTransform(p, [0.2, 0.4], [0, 0.5]);
  // The whole desk scene recedes slightly as information expands
  const sceneScale = useTransform(p, [0.34, 0.7], [1, 0.86]);
  const sceneY = useTransform(p, [0.34, 0.7], ["0svh", "6svh"]);
  const sceneOpacity = useTransform(p, [0.84, 0.96], [1, 0.15]);
  const dim = useTransform(p, [0.82, 0.95], [0, 0.55]);

  const panels = simple ? PANELS.slice(0, 4) : PANELS;

  return (
    <div className="absolute inset-0">
      {/* Calm dark room, faint sapphire spill */}
      <motion.div
        aria-hidden
        style={{ opacity: roomLight }}
        className="absolute inset-0"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(50% 45% at 50% 62%, rgba(46,107,255,0.16) 0%, rgba(46,107,255,0.04) 50%, transparent 75%)",
          }}
        />
      </motion.div>

      {/* Desk + student + laptop — one integrated illustration */}
      <motion.div
        style={{ scale: sceneScale, y: sceneY, opacity: sceneOpacity }}
        className="absolute inset-0 flex items-end justify-center pb-[14svh]"
      >
        <div className="relative w-[min(80vw,34rem)]">
          {/* Student silhouette, integrated with the light */}
          <svg viewBox="0 0 1000 700" className="w-full" fill="none" aria-label="Student at a desk opening a laptop">
            {/* Figure */}
            <circle cx="500" cy="300" r="58" fill="#1a2338" />
            <path d="M380 640 C 380 480 420 390 500 390 C 580 390 620 480 620 640 Z" fill="#1a2338" />
            {/* Screen light on the figure */}
            <motion.g style={{ opacity: glow }}>
              <circle cx="500" cy="300" r="58" fill="url(#faceLight)" />
              <path d="M380 640 C 380 480 420 390 500 390 C 580 390 620 480 620 640 Z" fill="url(#bodyLight)" />
            </motion.g>
            {/* Desk */}
            <rect x="180" y="560" width="640" height="14" rx="7" fill="#242e48" />
            <defs>
              <radialGradient id="faceLight" cx="0.5" cy="0.9" r="0.9">
                <stop offset="0%" stopColor="rgba(120,160,255,0.35)" />
                <stop offset="100%" stopColor="rgba(120,160,255,0)" />
              </radialGradient>
              <radialGradient id="bodyLight" cx="0.5" cy="0.15" r="0.8">
                <stop offset="0%" stopColor="rgba(120,160,255,0.22)" />
                <stop offset="100%" stopColor="rgba(120,160,255,0)" />
              </radialGradient>
            </defs>
          </svg>

          {/* Laptop — base + opening lid, positioned on the desk */}
          <div
            className="absolute left-1/2 top-[76%] -translate-x-1/2"
            style={{ perspective: 900, width: "38%" }}
          >
            {/* Lid / screen */}
            <motion.div
              style={{ rotateX: lidRot, transformOrigin: "bottom center" }}
              className="relative aspect-[16/10] w-full rounded-t-md border border-[#33405f] bg-[#101828]"
            >
              <motion.div style={{ opacity: glow }} className="absolute inset-[6%] rounded-sm">
                <div
                  className="h-full w-full rounded-sm"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(120,160,255,0.5) 0%, rgba(46,107,255,0.25) 100%)",
                    boxShadow: "0 0 60px 10px rgba(46,107,255,0.35)",
                  }}
                />
              </motion.div>
            </motion.div>
            {/* Base */}
            <div className="h-1.5 w-full rounded-b-md bg-[#33405f]" />
          </div>
        </div>
      </motion.div>

      {/* Information-flow lines (desktop only) */}
      {!simple && (
        <svg
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          <FlowLine p={p} index={0} x2={180} y2={260} />
          <FlowLine p={p} index={1} x2={820} y2={260} />
          <FlowLine p={p} index={2} x2={140} y2={480} />
          <FlowLine p={p} index={3} x2={860} y2={480} />
          <FlowLine p={p} index={4} x2={220} y2={700} />
          <FlowLine p={p} index={5} x2={780} y2={700} />
        </svg>
      )}

      {/* Interface layers, one at a time */}
      {panels.map((panel, i) => (
        <Panel key={panel.label} p={p} index={i} {...panel} />
      ))}

      <motion.div style={{ opacity: dim }} className="absolute inset-0 bg-bg" aria-hidden />

      <TitleBlock p={p} project={project} cta="Explore the case study" />
    </div>
  );
}
