import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Banknote, Check, Sparkles, Zap } from "lucide-react";
import SlideShell from "../components/SlideShell";

const txns = [
  { amt: "+$12,400.00", desc: "Stripe payout · INV-2241", match: "Acme Corp · Invoice", conf: 99 },
  { amt: "-$2,847.13", desc: "AWS · monthly compute", match: "Cloud Hosting · OpEx", conf: 98 },
  { amt: "-$425.00", desc: "Notion Labs Inc.", match: "Software · Subscriptions", conf: 96 },
  { amt: "+$8,000.00", desc: "Wire · TechVentures LLC", match: "Acme Corp · Retainer", conf: 94 },
  { amt: "-$1,225.50", desc: "Slack · annual", match: "Software · Subscriptions", conf: 92 },
];

export default function BankRec() {
  const [matched, setMatched] = useState<number>(0);

  useEffect(() => {
    const id = setInterval(() => {
      setMatched((m) => (m < txns.length ? m + 1 : m));
    }, 600);
    return () => clearInterval(id);
  }, []);

  return (
    <SlideShell variant="cyan" chapterIndex={4} chapterLabel="Day in the life · 9:02 AM">
      <div className="grid grid-cols-12 gap-12 items-center">
        <div className="col-span-5 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neon-cyan">
            <Banknote size={14} /> Chapter 01 · Bank reconciliation
          </div>
          <h2 className="font-display text-6xl leading-[1] text-balance">
            <span className="text-ink-muted line-through decoration-neon-rose/60 decoration-1">
              Four hours.
            </span>
            <br />
            <em className="text-neon-cyan">Fifteen minutes.</em>
          </h2>
          <div className="space-y-3 pt-2">
            <div className="rounded-lg border border-neon-rose/20 bg-neon-rose/5 px-4 py-3">
              <div className="text-xs font-mono uppercase text-neon-rose mb-1">
                The pain
              </div>
              <div className="text-sm text-ink">
                Sarah opens 8 spreadsheets to match 240 transactions across 3
                accounts. Rule-based matchers in QB hit ~60% accuracy. The rest
                is manual.
              </div>
            </div>
            <div className="rounded-lg border border-neon-cyan/20 bg-neon-cyan/5 px-4 py-3">
              <div className="text-xs font-mono uppercase text-neon-cyan mb-1">
                Fintra
              </div>
              <div className="text-sm text-ink">
                Plaid feeds + a learning categorization engine. Transactions
                auto-match with confidence scores. Sarah reviews exceptions,
                not the entire ledger.
              </div>
            </div>
          </div>
          <div className="flex items-center gap-6 pt-2 text-xs">
            <div>
              <div className="font-mono text-2xl text-neon-cyan">94%</div>
              <div className="text-ink-dim">auto-match rate</div>
            </div>
            <div className="h-8 w-px bg-line" />
            <div>
              <div className="font-mono text-2xl text-neon-cyan">15min</div>
              <div className="text-ink-dim">vs 4 hr in QB</div>
            </div>
            <div className="h-8 w-px bg-line" />
            <div>
              <div className="font-mono text-2xl text-neon-cyan">migration 008</div>
              <div className="text-ink-dim">plaid_banking.sql</div>
            </div>
          </div>
        </div>

        <div className="col-span-7">
          <div className="glass-strong rounded-2xl p-1 shadow-2xl">
            <div className="flex items-center justify-between px-5 py-3 border-b border-line">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-neon-emerald animate-pulse" />
                <span className="font-mono text-xs text-ink-muted">
                  Plaid · Chase ··3421 · synced 2s ago
                </span>
              </div>
              <button className="flex items-center gap-2 rounded-md bg-gradient-to-r from-neon-cyan to-neon-fuchsia px-3 py-1.5 text-xs font-medium text-bg">
                <Sparkles size={12} /> Auto-match
              </button>
            </div>
            <div className="p-4 space-y-2">
              {txns.map((t, i) => {
                const isMatched = i < matched;
                return (
                  <motion.div
                    key={i}
                    layout
                    className={`group grid grid-cols-12 items-center gap-3 rounded-lg border px-4 py-3 transition ${
                      isMatched
                        ? "border-neon-emerald/30 bg-neon-emerald/5"
                        : "border-line bg-bg-card"
                    }`}
                  >
                    <div className="col-span-2 font-mono text-sm text-ink">
                      {t.amt}
                    </div>
                    <div className="col-span-4 text-sm text-ink-muted truncate">
                      {t.desc}
                    </div>
                    <AnimatePresence mode="wait">
                      {isMatched ? (
                        <motion.div
                          key="m"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="col-span-5 flex items-center gap-2 text-sm text-ink"
                        >
                          <Zap size={12} className="text-neon-cyan" />
                          <span className="truncate">{t.match}</span>
                          <span className="font-mono text-[10px] text-neon-emerald">
                            {t.conf}%
                          </span>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="u"
                          className="col-span-5 text-sm text-ink-dim italic"
                        >
                          unmatched
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <div className="col-span-1 flex justify-end">
                      {isMatched && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="grid h-5 w-5 place-items-center rounded-full bg-neon-emerald/20"
                        >
                          <Check size={11} className="text-neon-emerald" />
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
            <div className="border-t border-line px-5 py-3 flex items-center justify-between text-xs font-mono">
              <span className="text-ink-dim">
                {matched}/{txns.length} reconciled
              </span>
              <span className="text-neon-cyan">
                Time saved: {(matched * 48).toFixed(0)} min
              </span>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
