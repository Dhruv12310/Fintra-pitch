import { motion } from "framer-motion";
import SlideShell from "../components/SlideShell";

const stats = [
  {
    big: "$300B",
    label: "Spent annually on bookkeeping & accounting software + services",
    sub: "US SMB market alone",
    color: "neon-cyan",
  },
  {
    big: "40%",
    label: "of SMB month-end closes take more than 5 business days",
    sub: "APQC benchmark",
    color: "neon-fuchsia",
  },
  {
    big: "80%",
    label: "QuickBooks SMB share, but it churns hard above 50 employees",
    sub: "The missing middle nobody owns",
    color: "neon-emerald",
  },
];

export default function Problem() {
  return (
    <SlideShell
      variant="trio"
      chapterIndex={2}
      chapterLabel="The market"
      eyebrow="Why now"
    >
      <div className="space-y-14">
        <div className="space-y-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-mono text-xs uppercase tracking-[0.22em] text-neon-cyan"
          >
            The problem
          </motion.div>
          <h2 className="font-display text-7xl leading-[1] text-balance">
            There is a <em className="neon-text">$20-50B gap</em>
            <br />
            between QuickBooks and NetSuite.
          </h2>
          <p className="text-xl text-ink-muted max-w-3xl pt-2">
            Companies outgrow QuickBooks at 50+ employees. They can't stomach
            NetSuite's 6-month implementation or six-figure price tag. So they
            limp along with spreadsheets and Slack threads.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.15, duration: 0.6 }}
              className="glass rounded-2xl p-8 hover:bg-bg-elev transition"
            >
              <div className={`font-display text-7xl text-${s.color} leading-none`}>
                {s.big}
              </div>
              <div className="mt-4 text-base text-ink leading-snug">
                {s.label}
              </div>
              <div className="mt-3 font-mono text-xs uppercase tracking-wider text-ink-dim">
                {s.sub}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="rounded-xl border border-line bg-bg-card px-6 py-4 max-w-3xl"
        >
          <span className="font-mono text-xs uppercase tracking-wider text-neon-cyan">
            Why now ·{" "}
          </span>
          <span className="text-ink-muted">
            Foundation models made AI agents over typed financial data viable
            in 2024-25. Whoever ships the agent layer first wins this market.
          </span>
        </motion.div>
      </div>
    </SlideShell>
  );
}
