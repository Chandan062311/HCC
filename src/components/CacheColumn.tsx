import { ReactNode } from "react";
import { motion } from "framer-motion";

type CacheColumnProps = {
  title: string;
  subtitle: string;
  accentBorderClass: string;
  accentGlowClass: string;
  headerSlot?: ReactNode;
  children: ReactNode;
  highlight?: boolean;
};

export default function CacheColumn({
  title,
  subtitle,
  accentBorderClass,
  accentGlowClass,
  headerSlot,
  children,
  highlight = false,
}: CacheColumnProps) {
  return (
    <motion.section
      layout
      className={`relative flex h-full min-h-[520px] flex-col rounded-2xl border bg-slate-950/60 p-4 backdrop-blur ${accentBorderClass} ${accentGlowClass}`}
    >
      {highlight && (
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-cyan-300/60"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        />
      )}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
            {title}
          </p>
          <h2 className="mt-2 text-lg font-semibold text-slate-100">
            {subtitle}
          </h2>
        </div>
        {headerSlot}
      </div>
      <div className="mt-4 flex-1">{children}</div>
    </motion.section>
  );
}
