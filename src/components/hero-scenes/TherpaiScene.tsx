"use client";

/**
 * THERPAI — cinematic hero sequence.
 * A calm abstract face → smooth zoom toward one eye → circular mask
 * transition through the pupil → abstract neural environment with a
 * conceptual brain that rotates to an overhead view → glowing pathways
 * with gentle pulses → TherpAI title.
 *
 * Deliberately abstract and elegant — line art, not anatomy. The finale
 * carries an explicit note that TherpAI is a conceptual business-plan
 * project, not a medical product.
 *
 * Replaceable assets (drop in /public/images/scenes/ and swap the SVG):
 *   therpai-face.png, therpai-neural-bg.png, therpai-brain-overhead.png
 */

import { motion, useTransform, type MotionValue } from "framer-motion";
import SceneShell from "./SceneShell";
import TitleBlock from "./TitleBlock";
import type { SceneProject } from "./HeroScene";

const LINE = "#aab6d4";
const VIOLET = "rgba(139,125,255,0.55)";
const BLUE = "rgba(90,120,255,0.6)";

/* Neural pathway that draws in with scroll, with a gentle time-based pulse. */
function NeuralPath({
  p,
  d,
  start,
  color,
}: {
  p: MotionValue<number>;
  d: string;
  start: number;
  color: string;
}) {
  const pathLength = useTransform(p, [start, start + 0.16], [0, 1]);
  return (
    <>
      <motion.path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
        style={{ pathLength }}
      />
      <motion.path
        d={d}
        fill="none"
        stroke="#ffffff"
        strokeWidth="0.6"
        strokeLinecap="round"
        style={{ pathLength }}
        animate={{ opacity: [0.05, 0.35, 0.05] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
    </>
  );
}

export default function TherpaiScene({ project }: { project: SceneProject }) {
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
  // Camera zoom toward the left eye (eye sits at 38% x, 44% y of the face container)
  const faceScale = useTransform(p, [0.04, 0.34], [1, simple ? 5 : 7]);
  const faceOpacity = useTransform(p, [0.26, 0.36], [1, 0]);
  const faceBlur = useTransform(p, [0.2, 0.34], ["blur(0px)", "blur(3px)"]);

  // Circular pupil-mask reveal of the neural world
  const clip = useTransform(
    p,
    [0.24, 0.4],
    ["circle(1.5% at 50% 46%)", "circle(125% at 50% 46%)"],
  );

  // Neural world: close brain view rotating up to overhead
  const brainSideOpacity = useTransform(p, [0.4, 0.48, 0.58, 0.66], [0, 1, 1, 0]);
  const brainTopOpacity = useTransform(p, [0.6, 0.7, 0.88, 0.98], [0, 1, 1, 0.15]);
  const brainScale = useTransform(p, [0.4, 0.75], [1.35, 1]);
  const dim = useTransform(p, [0.8, 0.95], [0, 0.5]);

  return (
    <div className="absolute inset-0">
      {/* Calm blue-violet lighting */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 45% at 50% 45%, rgba(110,100,255,0.12) 0%, rgba(46,107,255,0.05) 45%, transparent 75%)",
        }}
      />

      {/* Act I — the face, zooming toward the eye */}
      <motion.div
        style={{
          scale: faceScale,
          opacity: faceOpacity,
          filter: faceBlur,
          transformOrigin: "50% 46%",
        }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <svg
          viewBox="0 0 400 500"
          className="h-[min(72svh,80vw)] w-auto"
          fill="none"
          aria-label="Abstract line illustration of a calm human face"
        >
          {/* Head contour — single elegant line */}
          <path
            d="M200 40 C 120 40 88 110 88 190 C 88 235 96 280 118 320 C 140 362 168 396 200 396 C 232 396 260 362 282 320 C 304 280 312 235 312 190 C 312 110 280 40 200 40 Z"
            stroke={LINE}
            strokeWidth="1.6"
            opacity="0.8"
          />
          {/* Hair suggestion */}
          <path
            d="M110 160 C 112 90 150 58 200 58 C 250 58 288 90 290 160"
            stroke={LINE}
            strokeWidth="1.2"
            opacity="0.5"
          />
          {/* Left eye — the camera's destination (200,230 in viewBox ≈ 50%,46%) */}
          <path d="M168 230 C 180 218 220 218 232 230 C 220 240 180 240 168 230 Z" stroke={LINE} strokeWidth="1.6" />
          <circle cx="200" cy="229" r="7" stroke={LINE} strokeWidth="1.4" />
          <circle cx="200" cy="229" r="2.6" fill={LINE} opacity="0.9" />
          {/* Companion eye, softened */}
          <path d="M268 230 C 278 221 306 221 314 230 C 306 238 278 238 268 230 Z" stroke={LINE} strokeWidth="1.2" opacity="0.45" />
          {/* Nose + mouth hints */}
          <path d="M236 250 C 240 274 244 286 236 292" stroke={LINE} strokeWidth="1.2" opacity="0.5" />
          <path d="M212 330 C 228 338 252 338 266 330" stroke={LINE} strokeWidth="1.4" opacity="0.6" />
        </svg>
      </motion.div>

      {/* Act II — through the pupil into the neural environment */}
      <motion.div style={{ clipPath: clip }} className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(70% 60% at 50% 50%, #131a35 0%, #0a0e1a 80%)",
          }}
        />
        <motion.div
          style={{ scale: brainScale }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <svg viewBox="0 0 600 440" className="h-[min(60svh,86vw)] w-auto" fill="none">
            {/* Close internal perspective — flowing conceptual folds */}
            <motion.g style={{ opacity: brainSideOpacity }}>
              <path d="M90 260 C 120 150 220 100 310 120 C 400 140 480 120 510 200 C 535 270 480 330 380 340 C 280 350 140 350 90 260 Z" stroke={LINE} strokeWidth="1.6" opacity="0.7" />
              <path d="M150 250 C 180 190 250 160 320 175" stroke={LINE} strokeWidth="1.1" opacity="0.45" />
              <path d="M200 300 C 260 260 340 250 430 270" stroke={LINE} strokeWidth="1.1" opacity="0.45" />
              <path d="M300 140 C 320 190 310 240 340 300" stroke={LINE} strokeWidth="1.1" opacity="0.35" />
            </motion.g>
            {/* Overhead view — two hemispheres, gentle midline */}
            <motion.g style={{ opacity: brainTopOpacity }}>
              <ellipse cx="300" cy="220" rx="200" ry="150" stroke={LINE} strokeWidth="1.6" opacity="0.75" />
              <path d="M300 76 C 292 130 306 180 296 220 C 288 260 304 310 300 364" stroke={LINE} strokeWidth="1.3" opacity="0.6" />
              <path d="M180 140 C 220 160 210 200 170 220" stroke={LINE} strokeWidth="1" opacity="0.4" />
              <path d="M420 140 C 380 160 392 200 430 220" stroke={LINE} strokeWidth="1" opacity="0.4" />
              <path d="M200 300 C 240 282 260 300 240 330" stroke={LINE} strokeWidth="1" opacity="0.4" />
              <path d="M400 300 C 362 282 344 300 362 330" stroke={LINE} strokeWidth="1" opacity="0.4" />
            </motion.g>
            {/* Glowing neural pathways */}
            <NeuralPath p={p} start={0.46} color={BLUE} d="M120 340 C 200 280 260 300 300 220 C 330 160 400 150 470 180" />
            <NeuralPath p={p} start={0.52} color={VIOLET} d="M160 160 C 240 210 330 190 420 260 C 460 290 490 280 520 250" />
            {!simple && (
              <NeuralPath p={p} start={0.58} color={BLUE} d="M90 240 C 160 250 210 210 270 260 C 330 310 420 320 500 290" />
            )}
            {/* Gentle node pulses */}
            {[
              [300, 220],
              [420, 260],
              [200, 280],
            ].map(([cx, cy], i) => (
              <motion.circle
                key={i}
                cx={cx}
                cy={cy}
                r="3.5"
                fill="#cfd9ff"
                animate={{ opacity: [0.1, 0.6, 0.1] }}
                transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </svg>
        </motion.div>
      </motion.div>

      <motion.div style={{ opacity: dim }} className="absolute inset-0 bg-bg" aria-hidden />

      <TitleBlock
        p={p}
        project={project}
        note="A conceptual DECA business-plan project — not a functioning medical product."
      />
    </div>
  );
}
