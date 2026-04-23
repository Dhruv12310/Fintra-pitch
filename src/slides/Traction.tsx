import { motion } from "framer-motion";
import { GitCommit, Database, Layers, Rocket } from "lucide-react";
import SlideShell from "../components/SlideShell";

const stats = [
  { v: "27+", l: "DB migrations shipped", icon: Database, c: "neon-cyan" },
  { v: "30+", l: "API routes in production", icon: Layers, c: "neon-fuchsia" },
  { v: "5", l: "design partners in pilot", icon: Rocket, c: "neon-emerald" },
  { v: "2026 Q3", l: "GA · self-serve onboarding", icon: GitCommit, c: "neon-amber" },
];

const roadmap = [
  {
    when: "Now · shipped",
    color: "neon-emerald",
    items: [
      "Double-entry GL with immutable posted entries",
      "AR / AP / aging / credit notes / vendor credits",
      "Plaid bank feeds + auto-match",
      "AI agent over GL with citations",
      "Granular RBAC + audit log",
      "Period close with DB-level sentinel",
      "Live multi-currency + FX auto-journals",
      "Customizable dashboard (ECharts + sparklines)",
    ],
  },
  {
    when: "Next quarter · 2026 Q3",
    color: "neon-cyan",
    items: [
      "Multi-entity consolidation",
      "Embedded payroll (deel-style)",
      "SOC 2 Type I attestation",
      "Public API + Zapier integration",
    ],
  },
  {
    when: "12 months · 2027",
    color: "neon-fuchsia",
    items: [
      "Agent that runs the close, not just answers",
      "Vertical templates (SaaS, e-comm, agency)",
      "Embedded accounting API for fintech",
      "Auditor portal + read-only access",
    ],
  },
];

export default function Traction() {
  return (
    <SlideShell variant="cyan" chapterIndex={13} chapterLabel="Traction & roadmap">
      <div className="space-y-10">
        <div className="space-y-3 max-w-4xl">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-neon-cyan">
            Where we are · where we're going
          </div>
          <h2 className="font-display text-6xl leading-[1] text-balance">
            Built. Shipping. <em className="neon-text">Closing the gap.</em>
          </h2>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="glass rounded-xl p-5"
            >
              <s.icon size={16} className={`text-${s.c} mb-3`} />
              <div className={`font-display text-5xl text-${s.c} leading-none`}>
                {s.v}
              </div>
              <div className="text-sm text-ink-muted mt-2">{s.l}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4">
          {roadmap.map((col, i) => (
            <motion.div
              key={col.when}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.15 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <span
                  className={`h-2 w-2 rounded-full bg-${col.color} animate-pulse`}
                />
                <span
                  className={`font-mono text-xs uppercase tracking-wider text-${col.color}`}
                >
                  {col.when}
                </span>
              </div>
              <ul className="space-y-2.5">
                {col.items.map((it) => (
                  <li
                    key={it}
                    className="flex items-start gap-2 text-sm text-ink-muted"
                  >
                    <span
                      className={`mt-1.5 h-1 w-1 rounded-full bg-${col.color} shrink-0`}
                    />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}
