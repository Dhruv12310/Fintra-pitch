import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { sfx } from "../lib/sound";

const lines = [
  { t: 0, txt: "$ tail -f /var/log/quickbooks.log", c: "ink-dim" },
  { t: 600, txt: "[23:47:02] reconcile.start  account=Chase··3421  txns=240" },
  { t: 1100, txt: "[23:47:18] match.found      confidence=0.62  ⚠ rule-based" },
  { t: 1600, txt: "[23:47:43] period.guard    PASSED  ⚠ soft-warn only" },
  { t: 2100, txt: "[23:48:09] je.post  user=intern  period=2026-Q1·CLOSED  ✗" },
  { t: 2600, txt: "[23:48:09] ERROR  silent override  → restate next quarter", warn: true },
  { t: 3100, txt: "[23:48:34] fx.fetch        source=manual·copy-paste  ⚠" },
  { t: 3600, txt: "[23:49:01] aging.report ≠ gl.balance  diff=$11,402.18", warn: true },
  { t: 4100, txt: "[23:49:01] CRITICAL  reconciliation impossible · escalate", warn: true },
];

export default function Hook() {
  const [shown, setShown] = useState(0);
  const [phase, setPhase] = useState<"terminal" | "fade" | "punch">("terminal");

  useEffect(() => {
    const timers = lines.map((l, i) =>
      setTimeout(() => {
        setShown(i + 1);
        if (l.warn) sfx.reject();
        else sfx.type();
      }, l.t + 500)
    );
    const t1 = setTimeout(() => setPhase("fade"), 5800);
    const t2 = setTimeout(() => {
      setPhase("punch");
      sfx.whoosh();
    }, 6600);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#050507]">
      {/* CRT scanlines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05] z-10"
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent 0, transparent 2px, rgba(255,255,255,1) 3px, transparent 4px)",
        }}
      />
      {/* vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.85) 100%)",
        }}
      />

      <AnimatePresence mode="wait">
        {phase !== "punch" && (
          <motion.div
            key="term"
            initial={{ opacity: 1 }}
            animate={{ opacity: phase === "fade" ? 0.15 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 flex items-center justify-center px-12"
          >
            <div className="w-full max-w-5xl font-mono text-[15px] leading-[1.95] tracking-tight">
              <div className="mb-4 flex items-center gap-3 text-ink-dim text-xs">
                <span className="h-2.5 w-2.5 rounded-full bg-[#fb7185]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]/70" />
                <span className="ml-2">controller@acme · monthly-close</span>
                <span className="ml-auto text-[#fb7185]">11:47 PM · Mar 31</span>
              </div>
              {lines.slice(0, shown).map((l, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={l.warn ? "text-[#fb7185]" : "text-[#a8e6e9]"}
                >
                  <span className="text-ink-dim">{l.c ? "" : "  "}</span>
                  {l.txt}
                </motion.div>
              ))}
              {shown > 0 && shown < lines.length && (
                <span className="inline-block w-2 h-4 bg-[#22d3ee] animate-blink ml-1 align-middle" />
              )}
            </div>
          </motion.div>
        )}

        {phase === "punch" && (
          <motion.div
            key="punch"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center justify-center px-12"
          >
            <div className="text-center max-w-6xl">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="font-mono text-[10px] uppercase tracking-[0.4em] text-[#fb7185] mb-8"
              >
                · 11:51 PM · still working ·
              </motion.div>
              <motion.h1
                className="font-display text-[180px] leading-[0.85] text-balance"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.7 }}
              >
                Sarah won't sleep
                <br />
                <em className="text-[#fbbf24]">tonight.</em>
              </motion.h1>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4 }}
                className="mt-12 font-display text-2xl text-ink-muted italic"
              >
                She does this every month. Every quarter. Every year.
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.2 }}
                className="mt-16 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-dim"
              >
                press → to meet her tomorrow morning
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
