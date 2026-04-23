import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Play, RotateCcw, Trophy, Coffee } from "lucide-react";
import SlideShell from "../components/SlideShell";
import { sfx } from "../lib/sound";

const tasks = [
  "Reconcile bank feeds",
  "Match A/R invoices",
  "Match A/P bills",
  "Post FX adjustments",
  "Close subsidiary ledgers",
  "Run trial balance",
  "Post adjusting JEs",
  "Lock the period",
];

// QB takes 5 simulated days; Fintra takes 30 simulated seconds
// For demo: QB completes 1 task per 7s; Fintra completes 1 task per 0.7s
const QB_PER_TASK_MS = 7000;
const FT_PER_TASK_MS = 700;

export default function RaceClose() {
  const [running, setRunning] = useState(false);
  const [qb, setQb] = useState(0);
  const [ft, setFt] = useState(0);
  const [start, setStart] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const dingedFt = useRef(false);

  useEffect(() => {
    if (!running || start === null) return;
    let raf = 0;
    const tick = () => {
      const t = performance.now() - start;
      setNow(t);
      const qbDone = Math.min(tasks.length, Math.floor(t / QB_PER_TASK_MS));
      const ftDone = Math.min(tasks.length, Math.floor(t / FT_PER_TASK_MS));
      setQb(qbDone);
      setFt(ftDone);
      if (ftDone === tasks.length && !dingedFt.current) {
        sfx.celebrate();
        dingedFt.current = true;
      }
      if (qbDone < tasks.length || ftDone < tasks.length) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, start]);

  const reset = () => {
    setRunning(false);
    setQb(0);
    setFt(0);
    setNow(0);
    setStart(null);
    dingedFt.current = false;
  };

  const startRace = () => {
    reset();
    setRunning(true);
    setStart(performance.now());
    sfx.whoosh();
  };

  // map ms → realistic timer label
  const ftSecs = Math.min(now / 1000, 30).toFixed(1);
  const qbDays = Math.min(now / (QB_PER_TASK_MS * tasks.length / 5), 5).toFixed(1);

  return (
    <SlideShell variant="emerald" chapterIndex={15} chapterLabel="Side by side">
      <div className="space-y-8">
        <div className="flex items-end justify-between">
          <div className="space-y-2 max-w-3xl">
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-neon-emerald">
              Watch the close happen
            </div>
            <h2 className="font-display text-6xl leading-[0.95] text-balance">
              Race the close · <em className="neon-text">live.</em>
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={startRace}
              disabled={running && qb < tasks.length}
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-neon-cyan to-neon-fuchsia px-5 py-2.5 text-sm font-medium text-bg disabled:opacity-50"
            >
              <Play size={14} />
              {running ? "Racing…" : "Start race"}
            </button>
            <button
              onClick={reset}
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-bg-card text-ink-muted hover:text-ink"
              title="Reset"
            >
              <RotateCcw size={14} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* QuickBooks side */}
          <div className="rounded-2xl border border-line bg-bg-card overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-line bg-[rgba(251,113,133,0.04)]">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-ink">QuickBooks Online</span>
                <Coffee size={11} className="text-ink-dim" />
              </div>
              <div className="font-mono text-xs">
                <span className="text-ink-dim">elapsed: </span>
                <span className="text-neon-rose">{qbDays} days</span>
              </div>
            </div>
            <div className="p-5 space-y-2 min-h-[440px]">
              {tasks.map((t, i) => {
                const done = i < qb;
                const active = i === qb && running && qb < tasks.length;
                return (
                  <div
                    key={t}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                      done
                        ? "border border-neon-rose/15 bg-neon-rose/5 text-ink-muted"
                        : active
                        ? "border border-neon-amber/30 bg-neon-amber/5 text-ink"
                        : "border border-line bg-bg text-ink-dim"
                    }`}
                  >
                    <span
                      className={`grid h-5 w-5 place-items-center rounded-full text-[10px] font-mono ${
                        done
                          ? "bg-neon-rose/20 text-neon-rose"
                          : active
                          ? "bg-neon-amber/20 text-neon-amber animate-pulse"
                          : "bg-line/40 text-ink-dim"
                      }`}
                    >
                      {done ? "✓" : active ? "…" : i + 1}
                    </span>
                    <span className="flex-1">{t}</span>
                    {done && (
                      <span className="font-mono text-[10px] text-ink-dim">
                        {(QB_PER_TASK_MS / 1000 / 60).toFixed(0)} min ·
                        manual
                      </span>
                    )}
                  </div>
                );
              })}
              {qb >= tasks.length && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-4 text-center text-sm text-neon-rose font-mono"
                >
                  Closed at last. Sarah ate at her desk.
                </motion.div>
              )}
            </div>
          </div>

          {/* Fintra side */}
          <div className="rounded-2xl border border-neon-cyan/30 bg-neon-cyan/5 overflow-hidden glow-cyan">
            <div className="flex items-center justify-between px-5 py-3 border-b border-neon-cyan/20">
              <div className="flex items-center gap-2">
                <span className="grid h-4 w-4 place-items-center rounded bg-gradient-to-br from-neon-cyan to-neon-fuchsia">
                  <span className="font-mono text-[8px] font-bold text-bg">F</span>
                </span>
                <span className="font-mono text-xs text-ink">Fintra · auto-close</span>
              </div>
              <div className="font-mono text-xs">
                <span className="text-ink-dim">elapsed: </span>
                <span className="text-neon-cyan">{ftSecs}s</span>
              </div>
            </div>
            <div className="p-5 space-y-2 min-h-[440px]">
              {tasks.map((t, i) => {
                const done = i < ft;
                const active = i === ft && running && ft < tasks.length;
                return (
                  <motion.div
                    key={t}
                    layout
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                      done
                        ? "border border-neon-emerald/30 bg-neon-emerald/5 text-ink"
                        : active
                        ? "border border-neon-cyan/40 bg-neon-cyan/10 text-ink"
                        : "border border-line bg-bg-card text-ink-dim"
                    }`}
                  >
                    <span
                      className={`grid h-5 w-5 place-items-center rounded-full text-[10px] font-mono ${
                        done
                          ? "bg-neon-emerald/20 text-neon-emerald"
                          : active
                          ? "bg-neon-cyan/20 text-neon-cyan animate-pulse"
                          : "bg-line/40 text-ink-dim"
                      }`}
                    >
                      {done ? "✓" : active ? "…" : i + 1}
                    </span>
                    <span className="flex-1">{t}</span>
                    {done && (
                      <span className="font-mono text-[10px] text-neon-emerald">
                        {(FT_PER_TASK_MS / 1000).toFixed(1)}s · agent
                      </span>
                    )}
                  </motion.div>
                );
              })}
              <AnimatePresence>
                {ft >= tasks.length && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 flex items-center justify-center gap-3 rounded-lg border border-neon-emerald/30 bg-neon-emerald/10 py-3"
                  >
                    <Trophy size={16} className="text-neon-emerald" />
                    <span className="text-sm text-ink">
                      Closed in <span className="text-neon-emerald font-mono">{ftSecs}s</span>.
                      Sarah is at dinner.
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <Metric label="Tasks remaining (QB)" value={`${tasks.length - qb}`} c="text-neon-rose" />
          <Metric label="Tasks remaining (Fintra)" value={`${tasks.length - ft}`} c="text-neon-emerald" />
          <Metric
            label="Speed-up"
            value={qb > 0 ? `${Math.round((QB_PER_TASK_MS / FT_PER_TASK_MS))}×` : "··"}
            c="text-neon-cyan"
          />
        </div>
      </div>
    </SlideShell>
  );
}

function Metric({ label, value, c }: { label: string; value: string; c: string }) {
  return (
    <div className="rounded-xl border border-line bg-bg-card px-5 py-4">
      <div className="text-[10px] font-mono uppercase tracking-wider text-ink-dim">
        {label}
      </div>
      <div className={`font-display text-3xl mt-1 ${c}`}>{value}</div>
    </div>
  );
}
