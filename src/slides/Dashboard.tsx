import { motion } from "framer-motion";
import { LayoutDashboard, TrendingUp, TrendingDown } from "lucide-react";
import SlideShell from "../components/SlideShell";

function Spark({ color, up = true }: { color: string; up?: boolean }) {
  const points = up
    ? "0,30 10,28 20,25 30,22 40,18 50,16 60,12 70,10 80,7 90,5 100,3"
    : "0,5 10,8 20,12 30,15 40,18 50,22 60,20 70,25 80,28 90,27 100,30";
  return (
    <svg viewBox="0 0 100 32" className="w-full h-12">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        points={points}
      />
      <polyline
        fill={`url(#g-${color})`}
        stroke="none"
        points={`0,32 ${points} 100,32`}
        opacity="0.18"
      />
      <defs>
        <linearGradient id={`g-${color}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.5" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Dashboard() {
  return (
    <SlideShell variant="trio" chapterIndex={9} chapterLabel="Day in the life · 8:00 PM">
      <div className="grid grid-cols-12 gap-12 items-center">
        <div className="col-span-5 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neon-fuchsia">
            <LayoutDashboard size={14} /> Chapter 06 · Customizable dashboard
          </div>
          <h2 className="font-display text-6xl leading-[1] text-balance">
            The CFO sees what they need. <em className="neon-text">When they need it.</em>
          </h2>
          <div className="space-y-3 pt-2">
            <div className="rounded-lg border border-neon-rose/20 bg-neon-rose/5 px-4 py-3">
              <div className="text-xs font-mono uppercase text-neon-rose mb-1">
                The pain
              </div>
              <div className="text-sm text-ink">
                CEO wants the dashboard. QuickBooks dashboard is static. Sarah
                builds one in Excel, screenshots it, emails a PDF. Every. Single.
                Week.
              </div>
            </div>
            <div className="rounded-lg border border-neon-fuchsia/20 bg-neon-fuchsia/5 px-4 py-3">
              <div className="text-xs font-mono uppercase text-neon-fuchsia mb-1">
                Fintra
              </div>
              <div className="text-sm text-ink">
                Drag-and-drop widget grid with TradingView-grade charts,
                ECharts waterfalls, sparklines. Per-user layouts. The CFO
                builds her own. Sarah goes home.
              </div>
            </div>
          </div>
          <div className="flex items-center gap-6 pt-2 text-xs">
            <div>
              <div className="font-mono text-2xl text-neon-fuchsia">24+</div>
              <div className="text-ink-dim">widget types</div>
            </div>
            <div className="h-8 w-px bg-line" />
            <div>
              <div className="font-mono text-2xl text-neon-fuchsia">Live</div>
              <div className="text-ink-dim">no PDFs ever</div>
            </div>
            <div className="h-8 w-px bg-line" />
            <div>
              <div className="font-mono text-2xl text-neon-fuchsia">migration 027</div>
              <div className="text-ink-dim">align_dashboard_widgets</div>
            </div>
          </div>
        </div>

        <div className="col-span-7">
          <div className="glass-strong rounded-2xl p-4 shadow-2xl">
            <div className="flex items-center justify-between mb-4 px-1">
              <span className="font-mono text-xs text-ink">CFO Dashboard · Q1 2026</span>
              <span className="font-mono text-[10px] text-neon-emerald">● live</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="rounded-xl border border-line bg-bg-card p-4"
              >
                <div className="text-[10px] uppercase font-mono text-ink-dim">MRR</div>
                <div className="mt-1 text-3xl font-display text-ink">$248k</div>
                <div className="flex items-center gap-1 text-xs text-neon-emerald mt-1">
                  <TrendingUp size={11} /> +12.4%
                </div>
                <Spark color="#34d399" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="rounded-xl border border-line bg-bg-card p-4"
              >
                <div className="text-[10px] uppercase font-mono text-ink-dim">Cash</div>
                <div className="mt-1 text-3xl font-display text-ink">$1.84M</div>
                <div className="flex items-center gap-1 text-xs text-neon-emerald mt-1">
                  <TrendingUp size={11} /> +$120k MoM
                </div>
                <Spark color="#22d3ee" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="rounded-xl border border-line bg-bg-card p-4"
              >
                <div className="text-[10px] uppercase font-mono text-ink-dim">Burn</div>
                <div className="mt-1 text-3xl font-display text-ink">$182k</div>
                <div className="flex items-center gap-1 text-xs text-neon-rose mt-1">
                  <TrendingDown size={11} /> +4.1%
                </div>
                <Spark color="#fb7185" up={false} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="col-span-2 rounded-xl border border-line bg-bg-card p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="text-[10px] uppercase font-mono text-ink-dim">
                    Cash flow waterfall · Q1
                  </div>
                  <div className="font-mono text-[10px] text-ink-dim">
                    ECharts · widget
                  </div>
                </div>
                <svg viewBox="0 0 320 100" className="w-full h-28">
                  {[
                    { x: 0, h: 70, y: 15, c: "#22d3ee" },
                    { x: 50, h: 25, y: -20, c: "#34d399", off: 70 },
                    { x: 100, h: 18, y: -20, c: "#34d399", off: 95 },
                    { x: 150, h: 30, y: 30, c: "#fb7185", off: 113 },
                    { x: 200, h: 12, y: 30, c: "#fb7185", off: 83 },
                    { x: 250, h: 78, y: 7, c: "#e879f9" },
                  ].map((b, i) => (
                    <motion.rect
                      key={i}
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ delay: 0.8 + i * 0.08 }}
                      x={b.x + 10}
                      y={b.y}
                      width="40"
                      height={b.h}
                      fill={b.c}
                      opacity="0.85"
                      rx="2"
                      style={{ transformOrigin: `${b.x + 30}px ${b.y + b.h}px` }}
                    />
                  ))}
                </svg>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
                className="rounded-xl border border-line bg-bg-card p-4"
              >
                <div className="text-[10px] uppercase font-mono text-ink-dim">
                  AR aging
                </div>
                <div className="mt-2 space-y-1.5">
                  {[
                    { l: "Current", v: 78, c: "#34d399" },
                    { l: "1-30", v: 14, c: "#22d3ee" },
                    { l: "31-60", v: 6, c: "#fbbf24" },
                    { l: "61+", v: 2, c: "#fb7185" },
                  ].map((r) => (
                    <div key={r.l} className="flex items-center gap-2">
                      <div className="text-[10px] font-mono text-ink-dim w-10">
                        {r.l}
                      </div>
                      <div className="flex-1 h-1.5 rounded-full bg-line overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${r.v}%` }}
                          transition={{ delay: 1, duration: 0.7 }}
                          className="h-full rounded-full"
                          style={{ background: r.c }}
                        />
                      </div>
                      <div className="text-[10px] font-mono text-ink w-8 text-right">
                        {r.v}%
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
