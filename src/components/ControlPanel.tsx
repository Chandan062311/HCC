import { PlayCircle, Sparkles } from "lucide-react";

type ControlPanelProps = {
  stepCount: number;
  onStep: () => void;
  isRunning: boolean;
  speedMs: number;
  onToggleRun: () => void;
  onSpeedChange: (value: number) => void;
  onReset: () => void;
};

export default function ControlPanel({
  stepCount,
  onStep,
  isRunning,
  speedMs,
  onToggleRun,
  onSpeedChange,
  onReset,
}: ControlPanelProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-slate-800/70 bg-slate-950/70 px-6 py-4 shadow-lg shadow-black/40 backdrop-blur">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
          ML-Master 2.0
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-100">
          HCC Visualizer
        </h1>
        <p className="mt-1 text-xs uppercase tracking-[0.3em] text-slate-500">
          Product of ChandanAILabs
        </p>
        <p className="mt-1 text-sm text-slate-400">
          Agent steps simulated: <span className="text-cyan-300">{stepCount}</span>
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onStep}
          className="group inline-flex items-center gap-2 rounded-full border border-cyan-300/50 bg-cyan-300/10 px-5 py-2 text-sm font-semibold text-cyan-200 shadow-lg shadow-cyan-500/20 transition-all duration-200 hover:border-cyan-300 hover:bg-cyan-300/20 hover:text-cyan-100"
          aria-label="Simulate step"
        >
          <PlayCircle className="h-5 w-5" />
          Simulate Step
          <Sparkles className="h-4 w-4 text-cyan-100 opacity-60 transition-opacity group-hover:opacity-100" />
        </button>
        <button
          type="button"
          onClick={onToggleRun}
          className={`inline-flex items-center rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition ${
            isRunning
              ? "border-emerald-400/60 bg-emerald-400/10 text-emerald-200"
              : "border-slate-600/60 bg-slate-800/40 text-slate-300"
          }`}
          aria-pressed={isRunning}
        >
          {isRunning ? "Auto: On" : "Auto: Off"}
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center rounded-full border border-slate-700/60 bg-slate-900/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-300 transition hover:border-slate-500/80 hover:text-slate-100"
        >
          Reset
        </button>
      </div>
      <div className="min-w-[220px]">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-500">
          <span>Pulse speed</span>
          <span className="text-cyan-200">{speedMs}ms</span>
        </div>
        <input
          type="range"
          min={300}
          max={1600}
          step={100}
          value={speedMs}
          onChange={(event) => onSpeedChange(Number(event.target.value))}
          className="mt-2 w-full accent-cyan-300"
          aria-label="Simulation speed"
        />
      </div>
    </div>
  );
}
