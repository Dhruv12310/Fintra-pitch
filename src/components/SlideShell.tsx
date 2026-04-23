import { motion } from "framer-motion";
import { ReactNode } from "react";
import BackgroundFX from "./BackgroundFX";

interface Props {
  children: ReactNode;
  variant?: "cyan" | "fuchsia" | "emerald" | "trio" | "amber";
  grid?: boolean;
  align?: "center" | "start";
  eyebrow?: string;
  chapterIndex?: number;
  chapterLabel?: string;
}

export default function SlideShell({
  children,
  variant = "trio",
  grid = true,
  align = "center",
  eyebrow,
  chapterIndex,
  chapterLabel,
}: Props) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <BackgroundFX variant={variant} grid={grid} />
      <div className="relative z-10 h-full w-full">
        {(eyebrow || chapterLabel) && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="absolute left-10 top-8 flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-ink-dim"
          >
            {chapterIndex !== undefined && (
              <span className="font-mono text-neon-cyan">
                {String(chapterIndex).padStart(2, "0")}
              </span>
            )}
            {chapterLabel && <span>{chapterLabel}</span>}
            {eyebrow && <span className="text-ink-muted">/ {eyebrow}</span>}
          </motion.div>
        )}
        <div
          className={`flex h-full w-full px-12 ${
            align === "center"
              ? "items-center justify-center"
              : "items-start justify-start pt-32"
          }`}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-7xl"
          >
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
