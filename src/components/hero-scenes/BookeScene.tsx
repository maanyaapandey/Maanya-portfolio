"use client";

/**
 * BOOKE — cinematic hero sequence.
 * A closed book opens as you scroll; pages lift free; books and page
 * fragments drift at different depths; everything resolves into a digital
 * library grid, ending on the Booke title.
 *
 * Palette: silver pages, restrained warm highlights, gentle sapphire
 * reflections. Motion is weightless and controlled — no chaos.
 *
 * Replaceable assets (drop in /public/images/scenes/ and swap the SVG):
 *   booke-book-cover.png, booke-page-texture.png, booke-library-ui.png
 */

import { motion, useTransform, type MotionValue } from "framer-motion";
import SceneShell from "./SceneShell";
import TitleBlock from "./TitleBlock";
import type { SceneProject } from "./HeroScene";

const SILVER = "#dee5f0";
const WARM = "#e7dcc2";

/* One page lifting free of the book. */
function LiftingPage({
  p,
  delay,
  x,
  rot,
  warm = false,
}: {
  p: MotionValue<number>;
  delay: number;
  x: number;
  rot: number;
  warm?: boolean;
}) {
  const start = 0.28 + delay;
  const y = useTransform(p, [start, start + 0.3], ["0vh", "-52vh"]);
  const opacity = useTransform(p, [start, start + 0.06, start + 0.26, start + 0.32], [0, 0.9, 0.9, 0]);
  const rotate = useTransform(p, [start, start + 0.3], [0, rot]);
  return (
    <motion.div
      style={{ y, opacity, rotate, x }}
      className="absolute left-1/2 top-1/2 h-32 w-24 -translate-x-1/2 -translate-y-1/2 rounded-sm"
    >
      <div
        className="h-full w-full rounded-sm"
        style={{
          background: `linear-gradient(120deg, ${warm ? WARM : SILVER} 0%, #b9c3d6 100%)`,
          boxShadow: "0 8px 32px rgba(46,107,255,0.10)",
        }}
      />
    </motion.div>
  );
}

/* A background book drifting at depth. */
function DriftBook({
  p,
  startX,
  y,
  scale,
  blur,
  travel,
}: {
  p: MotionValue<number>;
  startX: string;
  y: string;
  scale: number;
  blur: number;
  travel: number;
}) {
  const drift = useTransform(p, [0.3, 0.8], [0, travel]);
  const opacity = useTransform(p, [0.32, 0.42, 0.72, 0.82], [0, 0.55, 0.55, 0]);
  return (
    <motion.div
      style={{ y: drift, opacity, left: startX, top: y, scale, filter: `blur(${blur}px)` }}
      className="absolute h-24 w-16"
    >
      <div
        className="h-full w-full rounded-r-md rounded-l-sm border-l-4"
        style={{
          background: "linear-gradient(105deg, #2a3550 0%, #1a2338 70%)",
          borderColor: "#3d4a6b",
          boxShadow: "inset 0 0 18px rgba(46,107,255,0.14)",
        }}
      />
    </motion.div>
  );
}

/* Library grid cell fading in at the end. */
function LibraryCell({ p, index }: { p: MotionValue<number>; index: number }) {
  const start = 0.62 + (index % 8) * 0.015;
  const opacity = useTransform(p, [start, start + 0.08, 0.9, 0.98], [0, 1, 1, 0.25]);
  const y = useTransform(p, [start, start + 0.08], [14, 0]);
  return (
    <motion.div
      style={{ opacity, y }}
      className="flex aspect-[3/4] items-end rounded-lg border border-line p-2"
    >
      <div className="h-1.5 w-2/3 rounded-full bg-line" />
    </motion.div>
  );
}

export default function BookeScene({ project }: { project: SceneProject }) {
  return (
    <SceneShell heightVh={400}>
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
  // The whole book: settles slightly larger, then recedes as the library forms
  const bookScale = useTransform(p, [0, 0.1, 0.55, 0.7], [0.92, 1, 1, 0.7]);
  const bookOpacity = useTransform(p, [0.55, 0.7], [1, 0]);
  // Front cover page-turn
  const coverRot = useTransform(p, [0.08, 0.32], [0, -165]);
  // Sapphire reflection sweep across the open book
  const sheenOpacity = useTransform(p, [0.12, 0.3, 0.5], [0, 0.35, 0]);
  // Library + finale
  const gridOpacity = useTransform(p, [0.6, 0.68, 0.92, 1], [0, 1, 1, 0.2]);
  const dim = useTransform(p, [0.8, 0.95], [0, 0.55]);

  return (
    <div className="absolute inset-0">
      {/* Ambient sapphire reflection in the dark editorial environment */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 45%, rgba(46,107,255,0.10) 0%, transparent 70%)",
        }}
      />

      {/* Depth layers — blurred background books (skipped on mobile) */}
      {!simple && (
        <>
          <DriftBook p={p} startX="16%" y="24%" scale={0.8} blur={5} travel={-70} />
          <DriftBook p={p} startX="78%" y="30%" scale={1.15} blur={2} travel={-110} />
          <DriftBook p={p} startX="26%" y="66%" scale={1.5} blur={0.5} travel={-140} />
          <DriftBook p={p} startX="70%" y="62%" scale={0.7} blur={6} travel={-60} />
        </>
      )}

      {/* The central book */}
      <motion.div
        style={{ scale: bookScale, opacity: bookOpacity, perspective: 1200 }}
        className="absolute left-1/2 top-1/2 h-48 w-36 -translate-x-1/2 -translate-y-1/2 sm:h-60 sm:w-44"
      >
        {/* Back board + page block */}
        <div
          className="absolute inset-0 rounded-r-lg rounded-l-sm"
          style={{
            background: `linear-gradient(100deg, ${SILVER} 0%, #c2cbdc 100%)`,
            boxShadow:
              "0 24px 80px rgba(0,0,0,0.5), 0 0 40px rgba(46,107,255,0.12)",
          }}
        />
        {/* Opening front cover */}
        <motion.div
          style={{ rotateY: coverRot, transformOrigin: "left center" }}
          className="absolute inset-0 rounded-r-lg rounded-l-sm border-l-4"
          >
          <div
            className="h-full w-full rounded-r-lg"
            style={{
              background: "linear-gradient(105deg, #223050 0%, #16203a 75%)",
              borderLeft: "4px solid #3d4a6b",
              backfaceVisibility: "hidden",
            }}
          />
        </motion.div>
        {/* Sapphire sheen across the revealed pages */}
        <motion.div
          style={{ opacity: sheenOpacity }}
          className="absolute inset-0 rounded-r-lg"
          aria-hidden
        >
          <div
            className="h-full w-full rounded-r-lg"
            style={{
              background:
                "linear-gradient(115deg, transparent 30%, rgba(46,107,255,0.35) 50%, transparent 70%)",
            }}
          />
        </motion.div>
      </motion.div>

      {/* Pages lifting free */}
      <LiftingPage p={p} delay={0} x={-30} rot={-9} />
      <LiftingPage p={p} delay={0.05} x={40} rot={7} warm />
      <LiftingPage p={p} delay={0.1} x={-90} rot={-14} />
      {!simple && <LiftingPage p={p} delay={0.14} x={100} rot={12} />}

      {/* The digital library resolving into place */}
      <motion.div
        style={{ opacity: gridOpacity }}
        className="absolute left-1/2 top-1/2 w-[min(88vw,44rem)] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="surface-luminous rounded-2xl border border-line p-4 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-accent" />
            <div className="h-1.5 w-24 rounded-full bg-line" />
          </div>
          <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
            {Array.from({ length: 8 }, (_, i) => (
              <LibraryCell key={i} p={p} index={i} />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Dim for the finale */}
      <motion.div style={{ opacity: dim }} className="absolute inset-0 bg-bg" aria-hidden />

      <TitleBlock p={p} project={project} />
    </div>
  );
}
