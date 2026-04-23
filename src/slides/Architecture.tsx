import { motion } from "framer-motion";
import {
  Database,
  Cpu,
  Sparkles,
  Layers,
  Lock,
  Zap,
  Globe,
  Bot,
} from "lucide-react";
import SlideShell from "../components/SlideShell";

const layers = [
  {
    title: "Frontend",
    desc: "Next.js 14 · App Router · PWA · TradingView · ECharts",
    icon: Layers,
    color: "neon-cyan",
    items: ["React 18", "Tailwind", "Framer Motion", "Service Worker"],
  },
  {
    title: "API",
    desc: "FastAPI · 30+ routers · typed Pydantic models",
    icon: Cpu,
    color: "neon-fuchsia",
    items: ["journals", "agent", "month_end", "reconciliation"],
  },
  {
    title: "AI Agent",
    desc: "Claude + tool use over typed GL primitives · pgvector RAG",
    icon: Bot,
    color: "neon-emerald",
    items: ["query_journal", "search_gl", "embed_doc", "cite_je"],
  },
  {
    title: "Data",
    desc: "Supabase Postgres · RLS · 27+ migrations · audit log",
    icon: Database,
    color: "neon-amber",
    items: ["RLS policies", "close sentinel", "immutable GL", "audit"],
  },
];

export default function Architecture() {
  return (
    <SlideShell
      variant="trio"
      chapterIndex={10}
      chapterLabel="Under the hood"
      eyebrow="Architecture"
    >
      <div className="space-y-10">
        <div className="space-y-3 max-w-4xl">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-neon-cyan">
            How it's built
          </div>
          <h2 className="font-display text-6xl leading-[1] text-balance">
            Multi-tenant from row 1.<br />
            <em className="neon-text">AI-native</em> from commit 1.
          </h2>
          <p className="text-lg text-ink-muted max-w-3xl">
            Most "AI accounting" products bolt an LLM onto a 20-year-old data
            model. Fintra's data layer was designed for the agent: typed
            primitives, RLS-enforced tenancy, immutable posted entries.
          </p>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {layers.map((l, i) => (
            <motion.div
              key={l.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.12 }}
              className="glass rounded-2xl p-5 hover:bg-bg-elev transition group"
            >
              <div
                className={`inline-grid h-9 w-9 place-items-center rounded-lg bg-${l.color}/15 border border-${l.color}/30 mb-4`}
              >
                <l.icon size={16} className={`text-${l.color}`} />
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-ink-dim mb-1">
                Layer {String(i + 1).padStart(2, "0")}
              </div>
              <div className="text-xl text-ink mb-1.5">{l.title}</div>
              <div className="text-xs text-ink-muted leading-relaxed mb-4">
                {l.desc}
              </div>
              <div className="space-y-1 pt-3 border-t border-line">
                {l.items.map((it) => (
                  <div
                    key={it}
                    className="flex items-center gap-2 font-mono text-[11px] text-ink-dim"
                  >
                    <span className={`h-1 w-1 rounded-full bg-${l.color}`} />
                    {it}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="grid grid-cols-3 gap-4"
        >
          <div className="glass rounded-xl p-4 flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-neon-emerald/15">
              <Lock size={14} className="text-neon-emerald" />
            </div>
            <div>
              <div className="text-sm text-ink">DB-level enforcement</div>
              <div className="text-xs text-ink-dim">
                close_sentinel, RLS, audit triggers
              </div>
            </div>
          </div>
          <div className="glass rounded-xl p-4 flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-neon-cyan/15">
              <Zap size={14} className="text-neon-cyan" />
            </div>
            <div>
              <div className="text-sm text-ink">Real-time integrations</div>
              <div className="text-xs text-ink-dim">
                Plaid, OXR, ECB, Stripe webhooks
              </div>
            </div>
          </div>
          <div className="glass rounded-xl p-4 flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-neon-fuchsia/15">
              <Sparkles size={14} className="text-neon-fuchsia" />
            </div>
            <div>
              <div className="text-sm text-ink">Agent over GL primitives</div>
              <div className="text-xs text-ink-dim">
                cited entries, no hallucination
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </SlideShell>
  );
}
