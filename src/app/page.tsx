"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Flame,
  Sparkles,
  Terminal,
  Vault,
  WandSparkles,
} from "lucide-react";
import CacheColumn from "@/components/CacheColumn";
import ControlPanel from "@/components/ControlPanel";
import Tooltip from "@/components/Tooltip";
import type { CacheLog, GoldenRule, Insight } from "@/components/types";

const DEFAULT_LOG_LIMIT = 5;

const LOG_LIBRARY = [
  "Epoch 1: loss=0.42, gradient stable.",
  "Syntax error detected in tool chain.",
  "Debugging: tracing failing unit tests.",
  "New dataset shard loaded into memory.",
  "Agent reflection: task decomposition updated.",
  "Model checkpoint saved and diffed.",
  "Tool call latency spike detected.",
  "Memory pressure high: pruning tokens.",
  "Context window nearing saturation.",
  "Planning: re-prioritizing subtasks.",
];

const GOLDEN_RULES: GoldenRule[] = [
  { id: "rule-clarify", text: "Clarify objectives before acting." },
  { id: "rule-summarize", text: "Summarize before you store." },
  { id: "rule-validate", text: "Validate outputs with reality." },
  { id: "rule-batch", text: "Batch updates to reduce churn." },
  { id: "rule-prioritize", text: "Prioritize signal over noise." },
];

const createId = () =>
  typeof crypto !== "undefined"
    ? crypto.randomUUID()
    : `id-${Math.random().toString(36).slice(2, 10)}`;

export default function Home() {
  const [stepCount, setStepCount] = useState(0);
  const [l1Logs, setL1Logs] = useState<CacheLog[]>([]);
  const [l2Insights, setL2Insights] = useState<Insight[]>([]);
  const [activeRuleId, setActiveRuleId] = useState<string | null>(null);
  const [promotion, setPromotion] = useState<Insight | null>(null);
  const [autoRun, setAutoRun] = useState(false);
  const [speedMs, setSpeedMs] = useState(900);
  const [logBurst, setLogBurst] = useState(2);
  const [logLimit, setLogLimit] = useState(DEFAULT_LOG_LIMIT);
  const [activityPulse, setActivityPulse] = useState(0);
  const [history, setHistory] = useState<number[]>([]);
  const [flashIndex, setFlashIndex] = useState(0);
  const [flashFront, setFlashFront] = useState(true);
  const [showGuide, setShowGuide] = useState(true);
  const [guideStep, setGuideStep] = useState(0);
  const [lastEvent, setLastEvent] = useState<
    "idle" | "log" | "promote" | "prefetch"
  >("idle");

  const flashCards = useMemo(
    () => [
      {
        front: "Context Saturation",
        back: "When L1 grows too fast, the agent risks losing critical signals.",
      },
      {
        front: "Context Promotion",
        back: "Compress multiple logs into one stable insight in L2.",
      },
      {
        front: "Prefetching",
        back: "L3 highlights reusable wisdom before the agent needs it.",
      },
      {
        front: "Evolving Experience",
        back: "L1 captures raw, high-fidelity events in real time.",
      },
    ],
    []
  );

  const handleStep = () => {
    const nextStep = stepCount + 1;
    const newEntries: CacheLog[] = Array.from({ length: logBurst }).map(
      (_, index) => {
        const log = LOG_LIBRARY[(nextStep + index) % LOG_LIBRARY.length];
        return {
          id: createId(),
          text: `Step ${nextStep}.${index + 1}: ${log}`,
        };
      }
    );

    const updatedLogs = [...l1Logs, ...newEntries];

    let nextEvent: "log" | "promote" | "prefetch" = "log";

    if (updatedLogs.length > logLimit) {
      const insightId = createId();
      const insight: Insight = {
        id: insightId,
        title: `Insight ${nextStep}: Consolidated behavior`,
        summary:
          "Promoted stable patterns from volatile execution logs into a reusable guide.",
        sourceSteps: [Math.max(1, nextStep - 1), nextStep],
      };

      setL1Logs([]);
      setL2Insights((prev) => [insight, ...prev].slice(0, 6));
      setPromotion(insight);
      window.setTimeout(() => setPromotion(null), 700);
      nextEvent = "promote";
    } else {
      setL1Logs(updatedLogs);
    }

    if (nextStep % 3 === 0) {
      const rule = GOLDEN_RULES[nextStep % GOLDEN_RULES.length];
      setActiveRuleId(rule.id);
      window.setTimeout(() => setActiveRuleId(null), 900);
      if (nextEvent !== "promote") {
        nextEvent = "prefetch";
      }
    }

    setStepCount(nextStep);
    setActivityPulse((value) => value + 1);
    setHistory((prev) => [...prev.slice(-14), updatedLogs.length]);
    setLastEvent(nextEvent);
  };

  const handleReset = () => {
    setStepCount(0);
    setL1Logs([]);
    setL2Insights([]);
    setActiveRuleId(null);
    setPromotion(null);
    setHistory([]);
    setActivityPulse(0);
    setFlashIndex(0);
    setFlashFront(true);
    setGuideStep(0);
    setLastEvent("idle");
  };

  useEffect(() => {
    if (!autoRun) return;
    const id = window.setInterval(() => handleStep(), speedMs);
    return () => window.clearInterval(id);
  }, [autoRun, speedMs, logBurst, logLimit, l1Logs, stepCount]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setFlashFront((value) => !value);
      setFlashIndex((value) => (value + 1) % flashCards.length);
    }, Math.max(1200, speedMs * 2));
    return () => window.clearInterval(id);
  }, [speedMs, flashCards.length]);

  const saturation = l1Logs.length >= logLimit;
  const saturationCopy = saturation
    ? "Context Saturation: L1 exceeded safe log volume."
    : "Context Saturation: L1 is within healthy range.";

  const promotionSlot = promotion ? (
    <motion.div
      layoutId={`promotion-${promotion.id}`}
      className="mt-3 rounded-lg border border-cyan-300/40 bg-cyan-300/10 px-3 py-2 text-xs text-cyan-100"
    >
      {promotion.title}
    </motion.div>
  ) : null;

  const insightCards = useMemo(() => l2Insights, [l2Insights]);
  const l1Pressure = Math.min(1, l1Logs.length / Math.max(1, logLimit));
  const l2Stability = Math.min(1, l2Insights.length / 6);
  const flashCard = flashCards[flashIndex];
  const guideSteps = [
    {
      title: "Step 1 · Flood L1",
      description:
        "Click Simulate Step or enable Auto to rapidly stream raw logs into L1.",
      target: "L1 Cache",
    },
    {
      title: "Step 2 · Promote to L2",
      description:
        "When L1 exceeds the limit, a single consolidated insight appears in L2.",
      target: "L2 Cache",
    },
    {
      title: "Step 3 · Prefetch L3",
      description:
        "Every three steps, L3 glows to show wisdom being recalled ahead of time.",
      target: "L3 Cache",
    },
    {
      title: "Step 4 · Tune the Pressure",
      description:
        "Adjust burst and limit sliders to visualize saturation and recovery cycles.",
      target: "Controls",
    },
  ];
  const activeGuide = guideSteps[guideStep];
  const storySteps = [
    {
      title: "Perceive",
      detail: "L1 ingests raw execution signals.",
      accent: "from-cyan-400/60 to-cyan-200/60",
    },
    {
      title: "Compress",
      detail: "L2 turns chaos into a single insight.",
      accent: "from-purple-400/60 to-purple-200/60",
    },
    {
      title: "Recall",
      detail: "L3 prefetches stable wisdom.",
      accent: "from-amber-400/60 to-amber-200/60",
    },
    {
      title: "Apply",
      detail: "Agent acts with reduced context load.",
      accent: "from-emerald-400/60 to-emerald-200/60",
    },
  ];
  const storyIndex =
    lastEvent === "promote"
      ? 1
      : lastEvent === "prefetch"
      ? 2
      : lastEvent === "log"
      ? 0
      : 3;
  const flowTargets = ["8%", "50%", "92%"];
  const storyNarratives = {
    idle: {
      title: "Story Card",
      what: "Press Simulate Step or Auto to start the cognitive story.",
      why: "We will show how raw logs become stable wisdom without overload.",
    },
    log: {
      title: "Story Card · L1 Ingest",
      what: "The agent is collecting fast, noisy signals in L1.",
      why: "High-fidelity logs capture detail but can quickly saturate context.",
    },
    promote: {
      title: "Story Card · L2 Promotion",
      what: "L1 overflow triggered consolidation into a single insight.",
      why: "Compression keeps essential patterns while removing noise.",
    },
    prefetch: {
      title: "Story Card · L3 Prefetch",
      what: "The agent is checking long-term wisdom before acting.",
      why: "Prefetching reduces latency and prevents repeated mistakes.",
    },
  };
  const activeStory = storyNarratives[lastEvent];
  const stars = useMemo(
    () =>
      Array.from({ length: 80 }).map((_, index) => ({
        id: `star-${index}`,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: Math.random() * 2.4 + 0.6,
        delay: Math.random() * 6,
        duration: Math.random() * 6 + 6,
        drift: Math.random() * 18 + 6,
      })),
    []
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#05070d] px-6 py-10 text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -left-32 top-12 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl"
          animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-0 top-24 h-80 w-80 rounded-full bg-purple-500/20 blur-3xl"
          animate={{ y: [0, -40, 0], x: [0, -20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-12 left-1/3 h-72 w-72 rounded-full bg-amber-400/15 blur-3xl"
          animate={{ y: [0, 25, 0], x: [0, -15, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[conic-gradient(from_90deg,rgba(34,211,238,0.15),rgba(167,139,250,0.1),rgba(251,191,36,0.12),rgba(34,211,238,0.15))] blur-3xl"
          animate={{ rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.08),transparent_65%)]"
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#1f2937,transparent_55%)] opacity-40" />
        {stars.map((star) => (
          <motion.span
            key={star.id}
            className="absolute rounded-full bg-white/70"
            style={{ top: star.top, left: star.left, width: star.size, height: star.size }}
            animate={{ opacity: [0.1, 0.9, 0.2], y: [0, -star.drift, 0] }}
            transition={{ duration: star.duration, repeat: Infinity, delay: star.delay, ease: "easeInOut" }}
          />
        ))}
      </div>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <div
          className={
            showGuide && activeGuide?.target === "Controls"
              ? "relative"
              : ""
          }
        >
          {showGuide && activeGuide?.target === "Controls" && (
            <motion.div
              className="pointer-events-none absolute -inset-2 rounded-3xl ring-2 ring-cyan-300/60"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
          )}
          <ControlPanel
            stepCount={stepCount}
            onStep={handleStep}
            isRunning={autoRun}
            speedMs={speedMs}
            onToggleRun={() => setAutoRun((value) => !value)}
            onSpeedChange={setSpeedMs}
            onReset={handleReset}
          />
        </div>

        <div className="rounded-2xl border border-slate-800/60 bg-slate-950/70 px-6 py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                Storyline
              </p>
              <h2 className="mt-2 text-lg font-semibold text-slate-100">
                From raw noise to actionable wisdom
              </h2>
            </div>
            <div className="text-xs text-slate-400">
              Current:{" "}
              <span className="text-cyan-200">
                {storySteps[storyIndex].title}
              </span>
            </div>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-4">
            {storySteps.map((step, index) => (
              <motion.div
                key={step.title}
                layout
                className={`rounded-xl border px-4 py-3 text-sm text-slate-100 transition ${
                  index === storyIndex
                    ? "border-cyan-300/60 bg-cyan-500/10"
                    : "border-slate-800/70 bg-slate-900/50"
                }`}
              >
                <div className="text-xs uppercase tracking-[0.3em] text-slate-500">
                  {index + 1}
                </div>
                <div className="mt-1 text-base font-semibold">
                  {step.title}
                </div>
                <p className="mt-2 text-xs text-slate-400">{step.detail}</p>
                <div
                  className={`mt-3 h-1 w-full rounded-full bg-gradient-to-r ${step.accent}`}
                />
              </motion.div>
            ))}
          </div>
          <div className="relative mt-6 h-10 rounded-full border border-slate-800/70 bg-slate-900/60">
            <div className="absolute inset-0 flex items-center justify-between px-6 text-[10px] uppercase tracking-[0.3em] text-slate-500">
              <span>L1</span>
              <span>L2</span>
              <span>L3</span>
            </div>
            <motion.div
              className="absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
              animate={{ left: flowTargets[Math.min(2, storyIndex)] }}
              transition={{ type: "spring", stiffness: 120, damping: 12 }}
            />
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-2xl border border-slate-800/60 bg-slate-950/70 p-6 lg:sticky lg:top-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-slate-500">
              <Sparkles className="h-4 w-4 text-cyan-200" />
              Story Card
            </div>
            <motion.div
              key={lastEvent}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4 rounded-xl border border-cyan-300/20 bg-cyan-500/10 p-4"
            >
              <div className="text-sm font-semibold text-cyan-100">
                {activeStory.title}
              </div>
              <p className="mt-3 text-sm text-slate-200">
                {activeStory.what}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                {activeStory.why}
              </p>
              <div className="mt-4 text-[11px] uppercase tracking-[0.3em] text-cyan-200/60">
                Step {stepCount}
              </div>
            </motion.div>
          </div>
          <div className="rounded-2xl border border-slate-800/60 bg-slate-950/70 p-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-slate-500">
              <Activity className="h-4 w-4 text-emerald-200" />
              Quick Legend
            </div>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <div className="rounded-lg border border-cyan-300/20 bg-cyan-500/10 p-3">
                L1 = short-term memory, high detail.
              </div>
              <div className="rounded-lg border border-purple-300/20 bg-purple-500/10 p-3">
                L2 = compressed insights.
              </div>
              <div className="rounded-lg border border-amber-300/20 bg-amber-500/10 p-3">
                L3 = long-term rules and wisdom.
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          <CacheColumn
            title="L1 Cache"
            subtitle="Evolving Experience"
            accentBorderClass={
              saturation ? "border-red-500/60" : "border-cyan-400/40"
            }
            accentGlowClass={
              saturation
                ? "shadow-[0_0_30px_rgba(248,113,113,0.35)]"
                : "shadow-[0_0_30px_rgba(34,211,238,0.2)]"
            }
            headerSlot={
              <Tooltip
                label="Context Saturation"
                description={saturationCopy}
                accentClassName={saturation ? "text-red-300" : "text-cyan-300"}
              />
            }
            highlight={showGuide && activeGuide?.target === "L1 Cache"}
          >
            <div className="flex h-full flex-col">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs uppercase tracking-[0.2em] text-cyan-200/70">
                <Terminal className="h-4 w-4" />
                Raw Logs Stream
                <div className="flex items-center gap-2">
                  <Flame className="h-4 w-4 text-red-300/80" />
                  <span className="text-[10px] text-slate-400">
                    burst
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={4}
                    step={1}
                    value={logBurst}
                    onChange={(event) =>
                      setLogBurst(Number(event.target.value))
                    }
                    className="w-24 accent-cyan-300"
                    aria-label="Log burst"
                  />
                  <span className="text-[10px] text-cyan-200">
                    {logBurst}x
                  </span>
                </div>
              </div>
              <div className="mt-3 rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-[11px] text-slate-400">
                <div className="flex items-center justify-between">
                  <span>Pressure</span>
                  <span className="text-cyan-200">
                    {Math.round(l1Pressure * 100)}%
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-400 via-cyan-300 to-red-400"
                    animate={{ width: `${Math.round(l1Pressure * 100)}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span>Limit</span>
                  <span className="text-cyan-200">{logLimit}</span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={8}
                  step={1}
                  value={logLimit}
                  onChange={(event) =>
                    setLogLimit(Number(event.target.value))
                  }
                  className="mt-2 w-full accent-cyan-300"
                  aria-label="Log limit"
                />
              </div>
              <div
                className={`mt-3 flex-1 space-y-2 overflow-hidden rounded-xl border border-white/10 bg-black/40 p-3 font-mono text-xs text-slate-200 shadow-inner ${
                  saturation ? "ring-1 ring-red-400/60" : ""
                }`}
              >
                <AnimatePresence initial={false}>
                  {l1Logs.map((log) => (
                    <motion.div
                      key={log.id}
                      layout
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-md border border-cyan-300/10 bg-cyan-300/5 px-2 py-1"
                    >
                      {log.text}
                    </motion.div>
                  ))}
                </AnimatePresence>
                {l1Logs.length === 0 && (
                  <p className="text-slate-500">
                    Waiting for new execution signals...
                  </p>
                )}
                {promotionSlot}
              </div>
            </div>
          </CacheColumn>

          <CacheColumn
            title="L2 Cache"
            subtitle="Refined Knowledge"
            accentBorderClass="border-purple-400/50"
            accentGlowClass="shadow-[0_0_30px_rgba(192,132,252,0.25)]"
            headerSlot={
              <Tooltip
                label="Context Promotion"
                description="Summarized insights rise from L1 and stabilize in L2."
                accentClassName="text-purple-300"
              />
            }
            highlight={showGuide && activeGuide?.target === "L2 Cache"}
          >
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-purple-200/70">
              <WandSparkles className="h-4 w-4" />
              Insight Cards
            </div>
            <div className="mt-3 space-y-3">
              <div className="rounded-xl border border-purple-300/20 bg-purple-500/5 px-3 py-2 text-[11px] text-purple-100/70">
                <div className="flex items-center justify-between">
                  <span>Stability</span>
                  <span>{Math.round(l2Stability * 100)}%</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    className="h-full bg-gradient-to-r from-purple-400 via-purple-300 to-fuchsia-300"
                    animate={{ width: `${Math.round(l2Stability * 100)}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
              <AnimatePresence initial={false}>
                {insightCards.map((insight) => (
                  <motion.div
                    key={insight.id}
                    layout
                    layoutId={`promotion-${insight.id}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-xl border border-purple-300/30 bg-purple-500/10 p-4 shadow-lg shadow-purple-500/20"
                  >
                    <div className="text-sm font-semibold text-purple-100">
                      {insight.title}
                    </div>
                    <p className="mt-2 text-xs text-purple-100/80">
                      {insight.summary}
                    </p>
                    <p className="mt-3 text-[11px] text-purple-200/70">
                      Source steps: {insight.sourceSteps.join(", ")}
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>
              {insightCards.length === 0 && (
                <p className="text-sm text-purple-200/70">
                  Awaiting promoted insights from L1.
                </p>
              )}
            </div>
          </CacheColumn>

          <CacheColumn
            title="L3 Cache"
            subtitle="Prior Wisdom Vault"
            accentBorderClass="border-amber-400/50"
            accentGlowClass="shadow-[0_0_30px_rgba(251,191,36,0.25)]"
            highlight={showGuide && activeGuide?.target === "L3 Cache"}
          >
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-amber-200/70">
              <Vault className="h-4 w-4" />
              Golden Rules
            </div>
            <div className="mt-3 rounded-xl border border-amber-300/20 bg-amber-500/5 px-3 py-2 text-[11px] text-amber-100/70">
              <div className="flex items-center justify-between">
                <span>Prefetch Pulse</span>
                <span>{activityPulse}</span>
              </div>
              <div className="mt-2 flex items-center gap-2 text-amber-200/80">
                <Activity className="h-3 w-3" />
                <span>
                  Agent checks wisdom every 3 steps for low-latency recall.
                </span>
              </div>
            </div>
            <div className="mt-3 space-y-3">
              {GOLDEN_RULES.map((rule) => {
                const isActive = rule.id === activeRuleId;
                return (
                  <motion.div
                    key={rule.id}
                    layout
                    animate={{
                      boxShadow: isActive
                        ? "0 0 20px rgba(251,191,36,0.6)"
                        : "0 0 0 rgba(251,191,36,0)",
                    }}
                    transition={{ duration: 0.3 }}
                    className={`rounded-xl border border-amber-300/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-100 ${
                      isActive ? "text-amber-50" : ""
                    }`}
                  >
                    {rule.text}
                  </motion.div>
                );
              })}
            </div>
          </CacheColumn>
        </div>
        <div className="rounded-2xl border border-slate-800/60 bg-slate-950/70 px-6 py-4">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs uppercase tracking-[0.3em] text-slate-500">
            <span>Activity Timeline</span>
            <span className="text-cyan-200">Last 15 pulses</span>
          </div>
          <div
            className="mt-4 grid gap-2"
            style={{ gridTemplateColumns: "repeat(15, minmax(0, 1fr))" }}
          >
            {Array.from({ length: 15 }).map((_, index) => {
              const value = history[index] ?? 0;
              const height = Math.max(10, Math.min(60, value * 10));
              return (
                <motion.div
                  key={`pulse-${index}`}
                  layout
                  className="flex h-16 items-end"
                >
                  <div
                    className="w-3 rounded-full bg-gradient-to-t from-cyan-500/60 via-blue-400/70 to-purple-400/70"
                    style={{ height }}
                  />
                </motion.div>
              );
            })}
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
            <Sparkles className="h-3 w-3 text-cyan-200" />
            Interactive readout of L1 activity volume per step.
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr_1fr]">
          <div className="rounded-2xl border border-slate-800/60 bg-slate-950/70 p-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-slate-500">
              <Sparkles className="h-4 w-4 text-cyan-200" />
              How to Use
            </div>
            <ol className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-cyan-300" />
                Click Simulate Step or enable Auto to flood L1 with raw logs.
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-purple-300" />
                Watch Context Promotion compress noisy logs into a single L2 insight.
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-amber-300" />
                Every 3 steps, L3 flashes to show prefetching of prior wisdom.
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-red-300" />
                Adjust burst/limit controls to visualize context saturation pressure.
              </li>
            </ol>
          </div>
          <div className="rounded-2xl border border-purple-300/20 bg-purple-500/5 p-6">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-purple-200/70">
              <span>Flash Card</span>
              <button
                type="button"
                onClick={() => setFlashFront((value) => !value)}
                className="rounded-full border border-purple-300/40 px-3 py-1 text-[10px] font-semibold text-purple-100/80"
              >
                Flip
              </button>
            </div>
            <motion.div
              key={`${flashIndex}-${flashFront ? "front" : "back"}`}
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4 rounded-xl border border-purple-300/30 bg-gradient-to-br from-purple-600/20 via-purple-500/10 to-fuchsia-500/10 p-4 text-sm text-purple-100 shadow-lg shadow-purple-500/20"
            >
              <div className="text-xs uppercase tracking-[0.3em] text-purple-200/60">
                {flashFront ? "Concept" : "Example"}
              </div>
              <div className="mt-2 text-sm font-semibold">
                {flashFront ? flashCard.front : flashCard.back}
              </div>
              <div className="mt-3 text-[11px] text-purple-100/70">
                Card {flashIndex + 1} of {flashCards.length}
              </div>
            </motion.div>
          </div>
          <div className="rounded-2xl border border-slate-800/60 bg-slate-950/70 p-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-slate-500">
              <Activity className="h-4 w-4 text-emerald-200" />
              Example Walkthrough
            </div>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <div className="rounded-lg border border-emerald-300/20 bg-emerald-500/10 p-3">
                Step 1-2: L1 collects noisy logs (fast updates).
              </div>
              <div className="rounded-lg border border-purple-300/20 bg-purple-500/10 p-3">
                Step 3-4: L1 exceeds limit, triggers consolidation into L2.
              </div>
              <div className="rounded-lg border border-amber-300/20 bg-amber-500/10 p-3">
                Step 6: L3 glows, showing the agent reusing prior wisdom.
              </div>
              <div className="rounded-lg border border-cyan-300/20 bg-cyan-500/10 p-3">
                Repeat: L1 repopulates with fresh experience.
              </div>
            </div>
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className="fixed bottom-6 right-6 rounded-full border border-cyan-300/40 bg-cyan-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100 shadow-lg shadow-cyan-500/20 backdrop-blur"
      >
        Show Guide
      </button>
      <AnimatePresence>
        {showGuide && activeGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-6 md:items-center"
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              className="w-full max-w-xl rounded-2xl border border-cyan-300/30 bg-slate-950/90 p-6 text-slate-100 shadow-2xl shadow-cyan-500/20"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/60">
                    Guided Tour · {activeGuide.target}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-cyan-100">
                    {activeGuide.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  className="rounded-full border border-slate-700/60 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300"
                >
                  Skip
                </button>
              </div>
              <p className="mt-4 text-sm text-slate-300">
                {activeGuide.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-slate-500">
                  {guideStep + 1} / {guideSteps.length}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setGuideStep((value) => Math.max(0, value - 1))
                    }
                    className="rounded-full border border-slate-700/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-200"
                    disabled={guideStep === 0}
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setGuideStep((value) =>
                        value === guideSteps.length - 1 ? 0 : value + 1
                      )
                    }
                    className="rounded-full border border-cyan-300/50 bg-cyan-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100"
                  >
                    {guideStep === guideSteps.length - 1 ? "Restart" : "Next"}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
