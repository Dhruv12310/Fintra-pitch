import { motion } from "framer-motion";
import { Check, X, Minus } from "lucide-react";
import SlideShell from "../components/SlideShell";

type Cell = "yes" | "no" | "partial" | "addon";

const competitors = ["QuickBooks", "Xero", "NetSuite", "Fintra"];
const rows: { feature: string; cells: Cell[] }[] = [
  { feature: "AI agent over GL with citations", cells: ["no", "no", "partial", "yes"] },
  { feature: "Immutable posted entries (DB-level)", cells: ["partial", "partial", "yes", "yes"] },
  { feature: "Live multi-currency + auto FX", cells: ["addon", "yes", "yes", "yes"] },
  { feature: "Granular per-feature RBAC", cells: ["no", "partial", "yes", "yes"] },
  { feature: "Customizable dashboard", cells: ["no", "no", "addon", "yes"] },
  { feature: "Plaid bank-feed auto-match", cells: ["partial", "partial", "addon", "yes"] },
  { feature: "Period close enforcement", cells: ["partial", "partial", "yes", "yes"] },
  { feature: "Audit-grade source-doc trace", cells: ["no", "partial", "yes", "yes"] },
];

const pricing = [
  { name: "QuickBooks", price: "$2.4k", note: "/yr · 50 seats" },
  { name: "Xero", price: "$3.0k", note: "/yr · 50 seats" },
  { name: "NetSuite", price: "$60k+", note: "/yr · 50 seats · +6mo impl" },
  { name: "Fintra", price: "$6k", note: "/yr · 50 seats · self-serve", highlight: true },
];

function Mark({ v }: { v: Cell }) {
  if (v === "yes")
    return (
      <span className="inline-grid h-7 w-7 place-items-center rounded-full bg-neon-emerald/15 border border-neon-emerald/30">
        <Check size={14} className="text-neon-emerald" strokeWidth={2.5} />
      </span>
    );
  if (v === "no")
    return (
      <span className="inline-grid h-7 w-7 place-items-center rounded-full bg-neon-rose/10 border border-neon-rose/20">
        <X size={14} className="text-neon-rose/70" />
      </span>
    );
  if (v === "partial")
    return (
      <span className="inline-grid h-7 w-7 place-items-center rounded-full bg-neon-amber/10 border border-neon-amber/30">
        <Minus size={14} className="text-neon-amber" />
      </span>
    );
  return (
    <span className="inline-grid h-7 w-auto px-2 place-items-center rounded-full bg-line/50 border border-line text-[10px] font-mono text-ink-dim">
      add-on $$
    </span>
  );
}

export default function Matrix() {
  return (
    <SlideShell variant="fuchsia" chapterIndex={11} chapterLabel="Why we win" eyebrow="Competitive">
      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 space-y-3 mb-2">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-neon-fuchsia">
            Competitive landscape
          </div>
          <h2 className="font-display text-6xl leading-[1] text-balance">
            10× cheaper than NetSuite. <em className="neon-text">Lap</em> QuickBooks on every modern feature.
          </h2>
        </div>

        <div className="col-span-8">
          <div className="glass-strong rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-line">
                  <th className="text-left px-5 py-3 font-mono text-[10px] uppercase tracking-wider text-ink-dim w-1/2">
                    Capability
                  </th>
                  {competitors.map((c, i) => (
                    <th
                      key={c}
                      className={`px-2 py-3 text-center font-mono text-[11px] uppercase tracking-wider ${
                        i === 3 ? "text-neon-cyan" : "text-ink-dim"
                      }`}
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <motion.tr
                    key={r.feature}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.06 }}
                    className="border-b border-line/60 last:border-b-0"
                  >
                    <td className="px-5 py-3 text-sm text-ink">{r.feature}</td>
                    {r.cells.map((c, j) => (
                      <td
                        key={j}
                        className={`px-2 py-2.5 text-center ${
                          j === 3 ? "bg-neon-cyan/[0.04]" : ""
                        }`}
                      >
                        <Mark v={c} />
                      </td>
                    ))}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="col-span-4 space-y-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-ink-dim">
            Pricing · 50 seats
          </div>
          {pricing.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className={`rounded-xl p-4 ${
                p.highlight
                  ? "border border-neon-cyan/30 bg-neon-cyan/5 glow-cyan"
                  : "border border-line bg-bg-card"
              }`}
            >
              <div className="flex items-baseline justify-between">
                <span
                  className={`text-sm ${
                    p.highlight ? "text-neon-cyan" : "text-ink"
                  }`}
                >
                  {p.name}
                </span>
                <span
                  className={`font-display text-3xl ${
                    p.highlight ? "neon-text" : "text-ink"
                  }`}
                >
                  {p.price}
                </span>
              </div>
              <div className="text-[11px] font-mono text-ink-dim mt-1">
                {p.note}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}
