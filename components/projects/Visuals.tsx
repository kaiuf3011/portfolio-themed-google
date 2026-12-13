"use client";

import { motion } from "motion/react";
import Image from "next/image";
import type { Project } from "@/content/site";
import { shapePath, type ShapeName } from "@/lib/shapes";
import { spring } from "@/lib/motion";
import { KnightGame } from "@/components/projects/KnightGame";

const tint: Record<Project["color"], string> = {
  blue: "var(--tint-blue)",
  red: "var(--tint-red)",
  yellow: "var(--tint-yellow)",
  green: "var(--tint-green)",
};
const solid: Record<Project["color"], string> = {
  blue: "var(--g-blue)",
  red: "var(--g-red)",
  yellow: "var(--g-yellow)",
  green: "var(--g-green)",
};

const THUMB_SHAPE: Record<string, ShapeName> = {
  "aphelion-ai": "sunny",
  "rgu-ai-assistant": "cookie",
  "jharkhand-safety-ar": "gem",
  seismora: "clover",
  "the-knight": "softBurst",
  "genrise-tech": "burst",
  ratira: "circle",
  "data-in-answers-out": "sunny",
  "rgu-exam-dispatch": "gem",
  "last-runner": "clover",
  "tedx-website": "softBurst",
};

/** Small shape-masked emblem shown on the right of a search result. */
export function ProjectThumb({ project, className = "" }: { project: Project; className?: string }) {
  const shape = THUMB_SHAPE[project.slug] ?? "cookie";
  const clip = `path("${shapePath(shape, 104)}")`;
  return (
    <div className={`relative h-[104px] w-[104px] shrink-0 ${className}`} style={{ clipPath: clip }}>
      {project.photo ? (
        <Image src={project.photo.src} alt="" fill sizes="104px" className="object-cover" />
      ) : (
        <div className="absolute inset-0 grid place-items-center" style={{ background: tint[project.color], color: solid[project.color] }}>
          <Emblem slug={project.slug} />
        </div>
      )}
    </div>
  );
}

function Emblem({ slug }: { slug: string }) {
  switch (slug) {
    case "aphelion-ai":
      return (
        <svg viewBox="0 0 48 48" width="52" height="52" aria-hidden>
          <circle cx="24" cy="24" r="9" fill="var(--g-yellow)" />
          <ellipse cx="24" cy="24" rx="20" ry="8" fill="none" stroke="currentColor" strokeWidth="2" transform="rotate(-25 24 24)" />
          <circle cx="42" cy="17" r="3" fill="currentColor" />
        </svg>
      );
    case "rgu-ai-assistant":
      return (
        <svg viewBox="0 0 48 48" width="52" height="52" aria-hidden>
          <rect x="4" y="8" width="28" height="18" rx="9" fill="currentColor" />
          <rect x="16" y="24" width="28" height="16" rx="8" fill="var(--g-blue)" />
          <circle cx="24" cy="32" r="2" fill="#fff" />
          <circle cx="30" cy="32" r="2" fill="#fff" />
          <circle cx="36" cy="32" r="2" fill="#fff" />
        </svg>
      );
    case "jharkhand-safety-ar":
      return (
        <svg viewBox="0 0 48 48" width="52" height="52" aria-hidden>
          <path d="M24 6 44 40H4L24 6Z" fill="var(--g-yellow)" stroke="#202124" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="22.5" y="17" width="3" height="12" rx="1.5" fill="#202124" />
          <circle cx="24" cy="34" r="2" fill="#202124" />
        </svg>
      );
    case "the-knight":
      return (
        <svg viewBox="0 0 12 12" width="48" height="48" shapeRendering="crispEdges" aria-hidden>
          <rect x="3" y="1" width="6" height="5" fill="#9aa0a6" />
          <rect x="4" y="3" width="4" height="1" fill="#202124" />
          <rect x="7" y="0" width="2" height="2" fill="var(--g-red)" />
          <rect x="3" y="6" width="6" height="4" fill="var(--g-blue)" />
          <rect x="3" y="10" width="2" height="2" fill="#5f6368" />
          <rect x="7" y="10" width="2" height="2" fill="#5f6368" />
          <rect x="10" y="4" width="1" height="6" fill="#dadce0" />
        </svg>
      );
    case "genrise-tech":
      return (
        <svg viewBox="0 0 48 48" width="52" height="52" aria-hidden>
          <rect x="4" y="8" width="40" height="32" rx="6" fill="none" stroke="currentColor" strokeWidth="3" />
          <line x1="4" y1="17" x2="44" y2="17" stroke="currentColor" strokeWidth="3" />
          <path d="M24 38V26M24 26l-6 6M24 26l6 6" fill="none" stroke="var(--g-yellow)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "ratira":
      return (
        <svg viewBox="0 0 48 48" width="52" height="52" aria-hidden>
          <circle cx="19" cy="17" r="7" fill="currentColor" />
          <path d="M6 40c0-8 6-13 13-13s13 5 13 13" fill="currentColor" />
          <path d="M34 10h8M34 17h8M34 24h5" stroke="var(--g-yellow)" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "data-in-answers-out":
      return (
        <svg viewBox="0 0 48 48" width="52" height="52" aria-hidden>
          <line x1="12" y1="14" x2="36" y2="14" stroke="currentColor" strokeWidth="2.5" />
          <line x1="12" y1="14" x2="24" y2="36" stroke="currentColor" strokeWidth="2.5" />
          <line x1="36" y1="14" x2="24" y2="36" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="12" cy="14" r="6" fill="currentColor" />
          <circle cx="36" cy="14" r="6" fill="var(--g-blue)" />
          <circle cx="24" cy="36" r="6" fill="var(--g-red)" />
        </svg>
      );
    case "rgu-exam-dispatch":
      return (
        <svg viewBox="0 0 48 48" width="52" height="52" aria-hidden>
          <rect x="6" y="12" width="36" height="26" rx="5" fill="currentColor" />
          <path d="M8 16l16 12 16-12" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx="38" cy="12" r="7" fill="var(--g-green)" />
          <path d="M34.5 12l2.5 2.5 4-5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "last-runner":
      return (
        <svg viewBox="0 0 48 48" width="52" height="52" aria-hidden>
          <rect x="4" y="30" width="10" height="14" fill="currentColor" />
          <rect x="17" y="22" width="12" height="22" fill="currentColor" opacity=".7" />
          <rect x="32" y="28" width="12" height="16" fill="currentColor" />
          <circle cx="23" cy="10" r="4" fill="var(--g-yellow)" />
          <path d="M10 22c4-10 8-12 13-12" fill="none" stroke="var(--g-yellow)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 5" />
        </svg>
      );
    case "tedx-website":
      return (
        <svg viewBox="0 0 48 48" width="52" height="52" aria-hidden>
          <rect x="6" y="9" width="36" height="6" rx="3" fill="currentColor" />
          <rect x="6" y="21" width="24" height="6" rx="3" fill="currentColor" opacity=".7" />
          <rect x="6" y="33" width="30" height="6" rx="3" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />
        </svg>
      );
    default:
      return null;
  }
}

/** The big visual at the top of a case study. */
export function ProjectVisual({ project }: { project: Project }) {
  const box = "relative w-full overflow-hidden rounded-xl";
  switch (project.slug) {
    case "aphelion-ai":
      return <FluxVisual className={box} />;
    case "rgu-ai-assistant":
      return <ChatVisual className={box} />;
    case "jharkhand-safety-ar":
      return <HazardVisual className={box} />;
    case "seismora":
      return <SeismoraVisual className={box} project={project} />;
    case "the-knight":
      return (
        <div className={`${box} aspect-[16/9] bg-[#202124]`}>
          <KnightGame />
        </div>
      );
    case "genrise-tech":
      return <GenriseVisual className={box} />;
    case "ratira":
      return <RatiraVisual className={box} />;
    case "data-in-answers-out":
      return <PipelineVisual className={box} steps={["data.csv", "Kafka", "Neo4j", "Chatbot"]} />;
    case "rgu-exam-dispatch":
      return <DispatchVisual className={box} />;
    case "last-runner":
      return <RunnerVisual className={box} />;
    case "tedx-website":
      return <DraftVisual className={box} />;
    default:
      return null;
  }
}

function FluxVisual({ className }: { className: string }) {
  // Illustrative waveform (not real mission data): a quiet baseline with two flare spikes.
  const pts = Array.from({ length: 120 }, (_, i) => {
    const x = (i / 119) * 600;
    const flare = (c: number, w: number, h: number) => h * Math.exp(-((i - c) ** 2) / w);
    const y = 150 - (14 * Math.sin(i / 6) + 6 * Math.sin(i / 2.3) + flare(42, 18, 70) + flare(88, 30, 105));
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return (
    <div className={`${className} aspect-[16/9] bg-[#0b1220] p-5 text-[#e8eaed]`}>
      <div className="flex items-center gap-2 font-mono text-[12px] text-[#9aa0a6]">
        <span className="h-2 w-2 rounded-full bg-g-green" />
        Mission control
        <span className="ml-auto">Illustrative</span>
      </div>
      <svg viewBox="0 0 600 200" className="mt-3 h-[70%] w-full" preserveAspectRatio="none" aria-label="Illustrative solar X-ray flux curve with two flares">
        {[40, 80, 120, 160].map((y) => (
          <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="#ffffff14" />
        ))}
        <motion.polyline
          points={pts.join(" ")}
          fill="none"
          stroke="var(--g-yellow)"
          strokeWidth="2.5"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, ease: [0.2, 0, 0, 1] }}
        />
      </svg>
      <div className="mt-2 flex flex-wrap gap-2 font-mono text-[12px]">
        {["SoLEXS", "HEL1OS", "X-ray flux"].map((l, i) => (
          <span key={l} className="rounded-full border border-white/15 px-2.5 py-0.5" style={{ color: ["#8ab4f8", "#f28b82", "#fdd663"][i] }}>
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

function ChatVisual({ className }: { className: string }) {
  const step = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 } };
  return (
    <div className={`${className} flex aspect-[16/9] flex-col justify-center gap-3 bg-surface-container p-5 sm:p-8`}>
      <motion.div {...step} transition={{ ...spring.spatialDefault, delay: 0.1 }} className="ml-auto max-w-[80%] rounded-xl rounded-br-xs bg-primary px-4 py-2.5 text-[15px] text-on-primary">
        What&apos;s the fee structure for CSE AI&amp;ML?
      </motion.div>
      <motion.div {...step} transition={{ ...spring.spatialDefault, delay: 0.5 }} className="mx-auto flex flex-wrap items-center gap-2 font-mono text-[12px] text-on-surface-variant">
        <span className="rounded-full bg-surface px-2.5 py-1">intent: fees</span>
        <span className="rounded-full bg-tint-green px-2.5 py-1 text-on-surface">exact-match ✓</span>
        <span className="rounded-full bg-surface px-2.5 py-1">top-k: 4</span>
      </motion.div>
      <motion.div {...step} transition={{ ...spring.spatialDefault, delay: 0.9 }} className="max-w-[85%] rounded-xl rounded-bl-xs bg-surface px-4 py-3 text-[15px]">
        Here&apos;s the current CSE (AI &amp; ML) fee breakdown, from the admissions handbook…
        <span className="mt-2 block w-fit rounded-full bg-surface-container-high px-2.5 py-0.5 font-mono text-[12px] text-on-surface-variant">source: admissions.md</span>
      </motion.div>
    </div>
  );
}

function HazardVisual({ className }: { className: string }) {
  return (
    <div className={`${className} aspect-[16/9] bg-[#1b1f24]`}>
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(#ffffff10 1px, transparent 1px), linear-gradient(90deg, #ffffff10 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
      <svg viewBox="0 0 320 180" className="absolute inset-0 h-full w-full" aria-hidden>
        <rect x="0" y="130" width="320" height="50" fill="#2a2f36" />
        <rect x="40" y="70" width="70" height="60" fill="#3c4043" />
        <circle cx="210" cy="78" r="12" fill="#9aa0a6" />
        <rect x="196" y="92" width="28" height="40" rx="6" fill="#5f6368" />
        <rect x="250" y="96" width="40" height="34" fill="#fbbc04" opacity=".8" />
      </svg>
      <motion.div
        className="absolute left-[56%] top-[30%] h-[48%] w-[22%] rounded-sm border-2 border-g-red"
        initial={{ opacity: 0, scale: 1.3 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ ...spring.spatialFast, delay: 0.6 }}
      >
        <span className="absolute -top-6 left-0 whitespace-nowrap rounded-xs bg-g-red px-1.5 py-0.5 font-mono text-[11px] text-white">HAZARD 0.94</span>
        <span className="absolute -bottom-6 left-0 whitespace-nowrap rounded-xs bg-g-yellow px-1.5 py-0.5 font-mono text-[11px] text-[#202124]">PPE MISSING</span>
      </motion.div>
      <motion.div
        aria-hidden
        className="absolute inset-x-0 h-0.5 bg-g-green/70 shadow-[0_0_12px_var(--g-green)]"
        animate={{ top: ["8%", "92%", "8%"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function SeismoraVisual({ className, project }: { className: string; project: Project }) {
  return (
    <div className={`${className} grid aspect-[16/9] grid-cols-[1fr_1.1fr] bg-tint-green`}>
      <div className="relative">
        <Image src={project.photo!.src} alt={project.photo!.alt} fill sizes="(min-width: 840px) 400px, 50vw" className="object-cover" priority />
        <span className="absolute bottom-3 left-3 rounded-full bg-surface/90 px-3 py-1 text-[12px] font-medium">Prototype, SIH 2025 finale</span>
      </div>
      <svg viewBox="0 0 200 160" className="h-full w-full p-4 text-on-surface" aria-label="Sketch of a prosthetic socket with a soft insert">
        <motion.path
          d="M60 20 C60 90 75 130 100 140 C125 130 140 90 140 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4 }}
        />
        <motion.path
          d="M70 24 C70 85 82 120 100 128 C118 120 130 85 130 24"
          fill="none"
          stroke="var(--g-green)"
          strokeWidth="5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, delay: 0.4 }}
        />
        <line x1="60" y1="14" x2="140" y2="14" stroke="currentColor" strokeDasharray="3 3" />
        <text x="100" y="10" textAnchor="middle" fontSize="9" fill="currentColor" fontFamily="var(--font-gsc)">Ø socket</text>
        <text x="100" y="156" textAnchor="middle" fontSize="9" fill="var(--g-green)" fontFamily="var(--font-gsc)">soft insert</text>
      </svg>
    </div>
  );
}

const stepIn = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 } };

function GenriseVisual({ className }: { className: string }) {
  return (
    <div className={`${className} grid aspect-[16/9] place-items-center bg-tint-green p-5 sm:p-8`}>
      <motion.div {...stepIn} transition={spring.spatialDefault} className="w-full max-w-[420px] overflow-hidden rounded-xl bg-surface shadow-float">
        <div className="flex items-center gap-1.5 border-b border-outline px-3 py-2">
          {["var(--g-red)", "var(--g-yellow)", "var(--g-green)"].map((c) => (
            <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />
          ))}
          <span className="ml-3 rounded-full bg-surface-container px-3 py-0.5 font-mono text-[11px] text-on-surface-variant">genrisetech.in</span>
        </div>
        <div className="space-y-2.5 p-4">
          <div className="h-4 w-2/3 rounded-full bg-on-surface/80" />
          <div className="h-2.5 w-full rounded-full bg-surface-container-high" />
          <div className="h-2.5 w-5/6 rounded-full bg-surface-container-high" />
          <div className="flex gap-2 pt-2">
            <span className="h-8 w-24 rounded-full bg-g-green" />
            <span className="h-8 w-20 rounded-full border border-outline" />
          </div>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ ...spring.spatialFast, delay: 0.7 }}
        className="absolute bottom-5 right-5 rounded-xl rounded-br-xs bg-primary px-3.5 py-2 text-[13px] text-on-primary shadow-float sm:bottom-8 sm:right-8"
      >
        What is slowing your business down?
      </motion.div>
    </div>
  );
}

function RatiraVisual({ className }: { className: string }) {
  // Illustrative exchange, not real recruiter data.
  const json = [
    ["role", '"Backend developer"'],
    ["experience_years", "2"],
    ["skills", '["Node.js", "SQL"]'],
    ["location", '"Coimbatore"'],
  ];
  return (
    <div className={`${className} flex aspect-[16/9] flex-col justify-center gap-3 bg-surface-container p-5 sm:p-8`}>
      <motion.div {...stepIn} transition={{ ...spring.spatialDefault, delay: 0.1 }} className="ml-auto max-w-[80%] rounded-xl rounded-br-xs bg-primary px-4 py-2.5 text-[15px] text-on-primary">
        We need a backend developer with two years of Node and SQL, based in Coimbatore.
      </motion.div>
      <motion.div {...stepIn} transition={{ ...spring.spatialDefault, delay: 0.6 }} className="max-w-[85%] self-start overflow-hidden rounded-xl rounded-bl-xs bg-[#202124] p-4 font-mono text-[12.5px] leading-[1.7] text-[#e8eaed]">
        {"{"}
        {json.map(([k, v]) => (
          <span key={k} className="block pl-4">
            <span className="text-[#8ab4f8]">&quot;{k}&quot;</span>: <span className="text-[#fdd663]">{v}</span>,
          </span>
        ))}
        {"}"}
      </motion.div>
      <p className="self-start font-mono text-[11px] text-on-surface-variant">Illustrative</p>
    </div>
  );
}

function PipelineVisual({ className, steps }: { className: string; steps: string[] }) {
  const colors = ["var(--g-yellow)", "var(--g-red)", "var(--g-blue)", "var(--g-green)"];
  return (
    <div className={`${className} grid aspect-[16/9] place-items-center bg-[#0b1220] p-5 text-[#e8eaed]`}>
      <div className="flex w-full max-w-[640px] flex-wrap items-center justify-center gap-y-4">
        {steps.map((label, i) => (
          <div key={label} className="flex items-center">
            <motion.span
              {...stepIn}
              transition={{ ...spring.spatialDefault, delay: 0.15 + i * 0.25 }}
              className="rounded-full border px-4 py-2 font-mono text-[13px]"
              style={{ borderColor: colors[i % 4], color: colors[i % 4] }}
            >
              {label}
            </motion.span>
            {i < steps.length - 1 && (
              <motion.span
                aria-hidden
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.25 }}
                className="mx-1 block h-0.5 w-6 origin-left bg-white/30 sm:w-10"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function DispatchVisual({ className }: { className: string }) {
  // Illustrative rows, not real candidates.
  const rows = [
    ["Candidate 001", "Credentials sent"],
    ["Candidate 002", "Credentials sent"],
    ["Candidate 003", "Credentials sent"],
    ["Candidate 004", "Scheduled"],
  ];
  return (
    <div className={`${className} flex aspect-[16/9] flex-col justify-center gap-2 bg-tint-red p-5 sm:p-8`}>
      {rows.map(([who, state], i) => (
        <motion.div key={who} {...stepIn} transition={{ ...spring.spatialDefault, delay: 0.1 + i * 0.2 }} className="flex items-center justify-between rounded-lg bg-surface px-4 py-2.5 text-[14px]">
          <span className="font-mono text-[13px]">{who}</span>
          <span className={`rounded-full px-2.5 py-0.5 text-[12px] ${state === "Scheduled" ? "bg-tint-yellow" : "bg-tint-green"}`}>{state}</span>
        </motion.div>
      ))}
      <p className="mt-1 font-mono text-[11px] text-on-surface-variant">Illustrative. Validated on a 113-candidate cohort.</p>
    </div>
  );
}

function RunnerVisual({ className }: { className: string }) {
  return (
    <div className={`${className} aspect-[16/9] bg-[#1b1f24]`}>
      <svg viewBox="0 0 320 180" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-label="Rooftop skyline with a runner leaping between buildings">
        {[
          [10, 110, 50],
          [70, 90, 40],
          [125, 120, 60],
          [195, 85, 45],
          [250, 105, 60],
        ].map(([x, y, w]) => (
          <rect key={x} x={x} y={y} width={w} height={180 - y} fill="#2a2f36" />
        ))}
        <motion.path
          d="M62 108 C 85 40 115 40 130 118"
          fill="none"
          stroke="var(--g-yellow)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="1 7"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, ease: [0.2, 0, 0, 1] }}
        />
        <motion.circle
          r="6"
          fill="var(--g-red)"
          initial={{ offsetDistance: "0%" }}
          animate={{ offsetDistance: "100%" }}
          transition={{ duration: 1.6, ease: [0.2, 0, 0, 1], repeat: Infinity, repeatDelay: 1.2 }}
          style={{ offsetPath: 'path("M62 108 C 85 40 115 40 130 118")' }}
        />
      </svg>
      <div className="absolute left-4 top-4 flex flex-wrap gap-2 font-mono text-[12px]">
        {["Prompt + map", "City", "Biomes"].map((l) => (
          <span key={l} className="rounded-full border border-white/15 px-2.5 py-0.5 text-[#e8eaed]">
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

function DraftVisual({ className }: { className: string }) {
  return (
    <div className={`${className} flex aspect-[16/9] flex-col justify-center gap-3 bg-[#0a0a0a] p-6 sm:p-10`}>
      {[
        ["100%", "#ffffff"],
        ["72%", "#ffffff"],
      ].map(([w, c], i) => (
        <motion.span key={i} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.7, delay: 0.1 + i * 0.2, ease: [0.2, 0, 0, 1] }} className="block h-6 origin-left rounded-full sm:h-8" style={{ width: w, background: c }} />
      ))}
      <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.7, delay: 0.5, ease: [0.2, 0, 0, 1] }} className="block h-6 w-[48%] origin-left rounded-full border-2 border-dashed border-[#eb0028] sm:h-8" />
      <p className="mt-2 font-mono text-[12px] text-[#eb0028]">draft_v0.9 — not final</p>
    </div>
  );
}
