import { Info } from "lucide-react";

type TooltipProps = {
  label: string;
  description: string;
  accentClassName?: string;
};

export default function Tooltip({
  label,
  description,
  accentClassName = "text-cyan-300",
}: TooltipProps) {
  return (
    <span className="group relative inline-flex items-center gap-1">
      <span className="text-xs uppercase tracking-[0.2em] text-slate-400">
        {label}
      </span>
      <Info className={`h-4 w-4 ${accentClassName}`} aria-hidden="true" />
      <span
        role="tooltip"
        className="pointer-events-none absolute left-1/2 top-full z-10 mt-2 w-56 -translate-x-1/2 rounded-lg border border-white/10 bg-slate-950/90 px-3 py-2 text-xs text-slate-200 opacity-0 shadow-lg shadow-black/60 transition-opacity duration-200 group-hover:opacity-100"
      >
        {description}
      </span>
    </span>
  );
}
