import { motion } from "framer-motion";
import { Target, Users, Code2, ShieldCheck } from "lucide-react";
import SlideShell from "../components/SlideShell";

const allocation = [
  { label: "Engineering hires (4)", pct: 50, color: "neon-cyan", icon: Code2 },
  { label: "GTM + design partners", pct: 25, color: "neon-fuchsia", icon: Users },
  { label: "SOC 2 + compliance", pct: 15, color: "neon-emerald", icon: ShieldCheck },
  { label: "Runway buffer (12 mo)", pct: 10, color: "neon-amber", icon: Target },
];

export default function Ask() {
  return (
    <SlideShell variant="trio" chapterIndex={14} chapterLabel="The ask">
      <div className="grid grid-cols-12 gap-12 items-center">
        <div className="col-span-6 space-y-6">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-neon-fuchsia">
            What we need
          </div>
          <h2 className="font-display text-7xl leading-[1] text-balance">
            Raising <em className="neon-text">$2.5M</em> seed.
          </h2>
          <p className="text-xl text-ink-muted leading-relaxed max-w-lg">
            To get to <span className="text-ink">$1M ARR</span> across{" "}
            <span className="text-ink">40 paying customers</span> in the missing
            middle, with SOC 2 attested, by{" "}
            <span className="text-ink">Q4 2026</span>.
          </p>

          <div className="pt-4 grid grid-cols-3 gap-4">
            <div className="rounded-xl border border-line bg-bg-card p-4">
              <div className="text-[10px] font-mono uppercase text-ink-dim">
                Pre-money
              </div>
              <div className="font-display text-2xl text-ink mt-1">$15M</div>
            </div>
            <div className="rounded-xl border border-line bg-bg-card p-4">
              <div className="text-[10px] font-mono uppercase text-ink-dim">
                Lead check
              </div>
              <div className="font-display text-2xl text-ink mt-1">$1.5M</div>
            </div>
            <div className="rounded-xl border border-line bg-bg-card p-4">
              <div className="text-[10px] font-mono uppercase text-ink-dim">
                Runway
              </div>
              <div className="font-display text-2xl text-ink mt-1">24 mo</div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="rounded-xl border border-neon-cyan/30 bg-neon-cyan/5 p-5 max-w-lg"
          >
            <div className="text-xs font-mono uppercase tracking-wider text-neon-cyan mb-2">
              Why now
            </div>
            <p className="text-sm text-ink leading-relaxed">
              Foundation models made the agent layer possible <em>this year</em>.
              Whoever ships AI-native accounting first owns the next decade
              of the SMB ledger.
            </p>
          </motion.div>
        </div>

        <div className="col-span-6">
          <div className="glass-strong rounded-2xl p-7">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-ink-dim">
                  Use of funds
                </div>
                <div className="font-display text-3xl text-ink mt-1">
                  $2.5M deployment
                </div>
              </div>
              <div className="text-xs font-mono text-ink-dim">
                18 months to next raise
              </div>
            </div>

            <div className="space-y-4">
              {allocation.map((a, i) => (
                <motion.div
                  key={a.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.12 }}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <a.icon size={13} className={`text-${a.color}`} />
                      <span className="text-sm text-ink">{a.label}</span>
                    </div>
                    <span className={`font-mono text-sm text-${a.color}`}>
                      {a.pct}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-line overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${a.pct}%` }}
                      transition={{ delay: 0.6 + i * 0.12, duration: 0.7 }}
                      className="h-full rounded-full"
                      style={{
                        background:
                          a.color === "neon-cyan"
                            ? "#22d3ee"
                            : a.color === "neon-fuchsia"
                            ? "#e879f9"
                            : a.color === "neon-emerald"
                            ? "#34d399"
                            : "#fbbf24",
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-7 pt-6 border-t border-line grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="font-display text-3xl text-ink">$1M</div>
                <div className="text-xs text-ink-dim mt-1">ARR by Q4 2026</div>
              </div>
              <div>
                <div className="font-display text-3xl text-ink">40</div>
                <div className="text-xs text-ink-dim mt-1">paying customers</div>
              </div>
              <div>
                <div className="font-display text-3xl text-ink">Series A</div>
                <div className="text-xs text-ink-dim mt-1">graduation metric</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
