import { motion } from "framer-motion";
import { Globe, ArrowRight, RefreshCw } from "lucide-react";
import SlideShell from "../components/SlideShell";

const currencies = [
  { from: "EUR", to: "USD", rate: "1.0842", trend: "+0.3%" },
  { from: "GBP", to: "USD", rate: "1.2691", trend: "+0.1%" },
  { from: "JPY", to: "USD", rate: "0.0067", trend: "−0.2%" },
  { from: "INR", to: "USD", rate: "0.0119", trend: "+0.0%" },
];

export default function MultiCurrency() {
  return (
    <SlideShell variant="amber" chapterIndex={8} chapterLabel="Day in the life · 6:20 PM">
      <div className="grid grid-cols-12 gap-12 items-center">
        <div className="col-span-5 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neon-amber">
            <Globe size={14} /> Chapter 05 · Multi-currency
          </div>
          <h2 className="font-display text-6xl leading-[1] text-balance">
            Live FX. <em className="text-neon-amber">Auto-journaled.</em>
          </h2>
          <div className="space-y-3 pt-2">
            <div className="rounded-lg border border-neon-rose/20 bg-neon-rose/5 px-4 py-3">
              <div className="text-xs font-mono uppercase text-neon-rose mb-1">
                The pain
              </div>
              <div className="text-sm text-ink">
                EU customer wires €14,200. Sarah copies today's rate from
                XE.com, manually books the gain/loss, and prays nobody asks
                for the source.
              </div>
            </div>
            <div className="rounded-lg border border-neon-amber/20 bg-neon-amber/5 px-4 py-3">
              <div className="text-xs font-mono uppercase text-neon-amber mb-1">
                Fintra
              </div>
              <div className="text-sm text-ink">
                Live rates from ECB + OXR with timestamped snapshots stored
                with each entry. Realized & unrealized gain/loss journals
                generated automatically. Auditor sees the rate source on every
                entry.
              </div>
            </div>
          </div>
          <div className="flex items-center gap-6 pt-2 text-xs">
            <div>
              <div className="font-mono text-2xl text-neon-amber">160+</div>
              <div className="text-ink-dim">currencies</div>
            </div>
            <div className="h-8 w-px bg-line" />
            <div>
              <div className="font-mono text-2xl text-neon-amber">0</div>
              <div className="text-ink-dim">manual touchpoints</div>
            </div>
            <div className="h-8 w-px bg-line" />
            <div>
              <div className="font-mono text-2xl text-neon-amber">routes/exchange_rates</div>
              <div className="text-ink-dim">live ECB feed</div>
            </div>
          </div>
        </div>

        <div className="col-span-7 space-y-3">
          <div className="glass-strong rounded-2xl p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <RefreshCw size={12} className="text-neon-amber animate-spin [animation-duration:6s]" />
                <span className="font-mono text-xs text-ink">Live FX feed</span>
              </div>
              <span className="font-mono text-[10px] text-ink-dim">
                source: ECB · updated 4s ago
              </span>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {currencies.map((c, i) => (
                <motion.div
                  key={c.from}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="rounded-xl border border-line bg-bg-card p-3"
                >
                  <div className="flex items-center gap-1.5 text-xs font-mono text-ink">
                    {c.from} <ArrowRight size={10} className="text-ink-dim" /> {c.to}
                  </div>
                  <div className="mt-1.5 font-mono text-2xl text-ink">
                    {c.rate}
                  </div>
                  <div
                    className={`text-[10px] font-mono mt-0.5 ${
                      c.trend.startsWith("+")
                        ? "text-neon-emerald"
                        : c.trend.startsWith("−")
                        ? "text-neon-rose"
                        : "text-ink-dim"
                    }`}
                  >
                    {c.trend}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="glass-strong rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-3 border-b border-line flex items-center justify-between">
              <span className="font-mono text-xs text-ink">
                Auto-journal · JE-04944
              </span>
              <span className="font-mono text-[10px] text-neon-emerald">
                ● posted
              </span>
            </div>
            <div className="p-5">
              <div className="text-xs text-ink-dim mb-2">
                Wire received · €14,200 · BNP Paribas → Chase ··3421
              </div>
              <table className="w-full text-sm font-mono">
                <thead>
                  <tr className="text-[10px] uppercase text-ink-dim border-b border-line">
                    <th className="text-left py-2">Account</th>
                    <th className="text-right py-2">Debit</th>
                    <th className="text-right py-2">Credit</th>
                    <th className="text-right py-2">FX</th>
                  </tr>
                </thead>
                <tbody className="text-ink">
                  <tr className="border-b border-line/60">
                    <td className="py-2">1010 · Cash · USD</td>
                    <td className="text-right text-neon-emerald">$15,395.64</td>
                    <td className="text-right text-ink-dim">··</td>
                    <td className="text-right text-ink-dim text-xs">@1.0842</td>
                  </tr>
                  <tr className="border-b border-line/60">
                    <td className="py-2">1200 · A/R · Globex EU</td>
                    <td className="text-right text-ink-dim">··</td>
                    <td className="text-right text-neon-rose">$15,180.40</td>
                    <td className="text-right text-ink-dim text-xs">@orig</td>
                  </tr>
                  <tr>
                    <td className="py-2">7400 · Realized FX gain</td>
                    <td className="text-right text-ink-dim">··</td>
                    <td className="text-right text-neon-rose">$215.24</td>
                    <td className="text-right text-ink-dim text-xs">delta</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </SlideShell>
  );
}
