import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Clock, DollarSign, AlertTriangle, FileCheck } from "lucide-react";
import SlideShell from "../components/SlideShell";

function Counter({ to, prefix = "", suffix = "", duration = 1.6 }: any) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let start: number | null = null;
    let raf: number;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min((ts - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(to * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, duration]);
  const formatted =
    to >= 1000 ? Math.round(v).toLocaleString() : v.toFixed(to < 10 ? 1 : 0);
  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export default function Impact() {
  return (
    <SlideShell
      variant="emerald"
      chapterIndex={12}
      chapterLabel="Financial impact"
      eyebrow="The payoff"
    >
      <div className="space-y-12">
        <div className="space-y-3 max-w-4xl">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-neon-emerald">
            Per customer · annual
          </div>
          <h2 className="font-display text-7xl leading-[1] text-balance">
            What Sarah's company gets back.
          </h2>
        </div>

        <div className="grid grid-cols-4 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass rounded-2xl p-6"
          >
            <Clock size={18} className="text-neon-cyan mb-4" />
            <div className="font-display text-6xl text-ink leading-none">
              <Counter to={420} suffix=" hr" />
            </div>
            <div className="text-sm text-ink mt-3">
              of finance time returned
            </div>
            <div className="text-xs font-mono text-ink-dim mt-1">
              ≈ 35 hr / month avoided
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="glass rounded-2xl p-6"
          >
            <DollarSign size={18} className="text-neon-fuchsia mb-4" />
            <div className="font-display text-6xl text-ink leading-none">
              <Counter to={68} prefix="$" suffix="k" />
            </div>
            <div className="text-sm text-ink mt-3">in fully-loaded labor</div>
            <div className="text-xs font-mono text-ink-dim mt-1">
              @ $160/hr controller cost
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass rounded-2xl p-6"
          >
            <AlertTriangle size={18} className="text-neon-amber mb-4" />
            <div className="font-display text-6xl text-ink leading-none">
              <Counter to={94} suffix="%" />
            </div>
            <div className="text-sm text-ink mt-3">drop in posting errors</div>
            <div className="text-xs font-mono text-ink-dim mt-1">
              vs spreadsheet workflow
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
            className="glass rounded-2xl p-6"
          >
            <FileCheck size={18} className="text-neon-emerald mb-4" />
            <div className="font-display text-6xl text-ink leading-none">
              <Counter to={5} suffix=" → 1" />
            </div>
            <div className="text-sm text-ink mt-3">days to month-end close</div>
            <div className="text-xs font-mono text-ink-dim mt-1">
              5× faster than industry median
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="grid grid-cols-2 gap-6"
        >
          <div className="rounded-2xl border border-line bg-bg-card p-6">
            <div className="text-xs font-mono uppercase tracking-wider text-neon-cyan mb-3">
              ROI math
            </div>
            <div className="text-base text-ink-muted leading-relaxed">
              At <span className="text-ink">$6k/yr</span> for Fintra and{" "}
              <span className="text-ink">$68k</span> in labor returned, the
              average customer sees <span className="text-neon-emerald font-semibold">11.3× ROI</span> in
              year one, before counting the cost of one missed audit finding.
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-bg-card p-6">
            <div className="text-xs font-mono uppercase tracking-wider text-neon-fuchsia mb-3">
              Compounding moat
            </div>
            <div className="text-base text-ink-muted leading-relaxed">
              Every entry the agent processes makes the next one faster. Every
              user-defined rule sharpens auto-match. <span className="text-ink">The longer they use it, the harder it is to leave.</span>
            </div>
          </div>
        </motion.div>
      </div>
    </SlideShell>
  );
}
