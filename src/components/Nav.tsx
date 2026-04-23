import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SoundToggle from "./SoundToggle";

interface Props {
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  onJump: (i: number) => void;
  title: string;
}

export default function Nav({ index, total, onPrev, onNext, onJump, title }: Props) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="pointer-events-none fixed bottom-0 left-0 right-0 z-50 px-8 pb-6"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-line bg-bg-card px-3 py-2 text-xs text-ink-muted backdrop-blur-xl">
            <span className="font-mono text-neon-cyan">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="h-3 w-px bg-line" />
            <span className="font-mono">{String(total).padStart(2, "0")}</span>
            <span className="h-3 w-px bg-line" />
            <span className="max-w-[280px] truncate">{title}</span>
          </div>

          <div className="pointer-events-auto flex items-center gap-2">
            <SoundToggle />
            <span className="h-4 w-px bg-line" />
            <button
              onClick={onPrev}
              disabled={index === 0}
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-bg-card text-ink-muted backdrop-blur-xl transition hover:border-neon-cyan/40 hover:text-ink disabled:opacity-30"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={onNext}
              disabled={index === total - 1}
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-bg-card text-ink-muted backdrop-blur-xl transition hover:border-neon-cyan/40 hover:text-ink disabled:opacity-30"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="pointer-events-auto mx-auto mt-4 flex max-w-7xl items-center gap-1.5">
          {Array.from({ length: total }).map((_, i) => (
            <button
              key={i}
              onClick={() => onJump(i)}
              className="group relative h-1 flex-1 overflow-hidden rounded-full bg-line"
              aria-label={`Jump to slide ${i + 1}`}
            >
              <motion.span
                className="absolute inset-0 origin-left rounded-full"
                style={{
                  background:
                    i <= index
                      ? "linear-gradient(90deg, #22d3ee, #e879f9)"
                      : "transparent",
                }}
                animate={{ scaleX: i <= index ? 1 : 0 }}
                transition={{ duration: 0.4 }}
              />
            </button>
          ))}
        </div>
      </motion.div>

      <div className="pointer-events-none fixed left-8 top-7 z-50 flex items-center gap-2.5">
        <div className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-neon-cyan to-neon-fuchsia">
          <span className="font-mono text-[10px] font-bold text-bg">F</span>
        </div>
        <span className="font-display text-lg italic text-ink">Fintra</span>
      </div>

      <div className="pointer-events-none fixed right-8 top-7 z-50 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-dim">
        Pitch · v1.0
      </div>
    </>
  );
}
