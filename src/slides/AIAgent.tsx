import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Sparkles, Send, FileText, TrendingDown, Cpu } from "lucide-react";
import SlideShell from "../components/SlideShell";
import { sfx } from "../lib/sound";

type Msg = { role: "user" | "agent"; text: string; cites?: string[] };

const seed: Msg[] = [
  {
    role: "user",
    text: "Why did revenue drop in March?",
  },
  {
    role: "agent",
    text:
      "Revenue dropped $42,180 (−18% MoM) in March. Three drivers:\n\n1. Acme Corp paused their $25k retainer (JE-04812, 2026-03-04)\n2. Two annual contracts billed in Feb instead of March (INV-2188, INV-2191)\n3. One customer downgrade reduced MRR by $4,200 (JE-04901)\n\nUnderlying churn rate is unchanged. Net of timing, real decline is $7,180.",
    cites: ["JE-04812", "INV-2188", "INV-2191", "JE-04901"],
  },
];

const responseTemplates: { match: RegExp; respond: () => Msg }[] = [
  {
    match: /(burn|runway|cash)/i,
    respond: () => ({
      role: "agent",
      text:
        "Current cash: $1.84M. Net burn: $182k/mo (Q1 avg).\n\nRunway at current burn = 10.1 months.\n\nDriven by: payroll (62%), AWS (8%), software (6%). One-time legal in March added $14k.",
      cites: ["GL-cash", "JE-04901", "JE-04944"],
    }),
  },
  {
    match: /(top|biggest).*(customer|account)/i,
    respond: () => ({
      role: "agent",
      text:
        "Top 5 customers by ARR (TTM):\n\n1. Globex EU · $148k\n2. Stark Industries · $112k\n3. Wayne Enterprises · $96k\n4. Initech · $84k\n5. Acme Corp · $72k (paused)\n\nConcentration: top 5 = 41% of ARR. Above healthy threshold of 35%.",
      cites: ["INV-2241", "INV-2188", "INV-2191"],
    }),
  },
  {
    match: /(unmatched|unreconciled|reconcile|bank)/i,
    respond: () => ({
      role: "agent",
      text:
        "3 unmatched bank txns above $1k:\n\n• Wire $8,000 · TechVentures LLC · 2026-04-19 · likely retainer (94% match score)\n• Debit $2,847.13 · uncategorized · vendor lookup needed\n• Credit $1,440 · Stripe payout · partial INV-2244\n\nOne click in /banking will auto-resolve all three.",
      cites: ["BANK-3421"],
    }),
  },
  {
    match: /(close|month.?end|period)/i,
    respond: () => ({
      role: "agent",
      text:
        "Q1 close status:\n\n✓ Bank rec complete (3/3 accounts)\n✓ A/R aging tied to GL\n✓ A/P bills posted through 03-31\n⚠ 2 FX adjustments pending\n⚠ 1 prepaid expense not amortized\n\nETA to close: ~4 minutes if you approve the 3 staged JEs.",
      cites: ["JE-04944", "JE-04951"],
    }),
  },
  {
    match: /(margin|gross|profit)/i,
    respond: () => ({
      role: "agent",
      text:
        "Gross margin (Q1): 78.4%.\n\nUp 220 bps QoQ. Driver: AWS reserved-instance commit reduced infra cost from 9.1% → 7.8% of revenue.\n\nOperating margin: −12% (still investing). Path to break-even at $4.2M ARR.",
      cites: ["GL-cogs", "GL-rev"],
    }),
  },
];

const fallback = (q: string): Msg => ({
  role: "agent",
  text: `Searching the GL for "${q.slice(0, 40)}…"\n\nI found 4,218 entries this quarter. To answer that precisely I'd query the journal_lines table joined to chart_of_accounts. Try asking about: revenue, burn, top customers, unmatched bank, close status, or margins.`,
  cites: ["GL-search"],
});

const suggestions = [
  "What's our runway?",
  "Top customers by ARR",
  "Unmatched bank txns",
  "Are we ready to close?",
];

export default function AIAgent() {
  const [msgs, setMsgs] = useState<Msg[]>(seed);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 99999, behavior: "smooth" });
  }, [msgs, thinking]);

  const send = (q: string) => {
    if (!q.trim()) return;
    sfx.pop();
    setMsgs((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      const tpl = responseTemplates.find((r) => r.match.test(q));
      const resp = tpl ? tpl.respond() : fallback(q);
      setMsgs((m) => [...m, resp]);
      setThinking(false);
      sfx.ding();
    }, 1100);
  };

  return (
    <SlideShell variant="fuchsia" chapterIndex={6} chapterLabel="Day in the life · 11:30 AM">
      <div className="grid grid-cols-12 gap-12 items-center">
        <div className="col-span-5 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neon-fuchsia">
            <Sparkles size={14} /> Chapter 02 · Ask the ledger
          </div>
          <h2 className="font-display text-6xl leading-[1] text-balance">
            Talk to your books like a <em className="neon-text">person.</em>
          </h2>
          <div className="space-y-3 pt-2">
            <div className="rounded-lg border border-neon-rose/20 bg-neon-rose/5 px-4 py-3">
              <div className="text-xs font-mono uppercase text-neon-rose mb-1">
                The pain
              </div>
              <div className="text-sm text-ink">
                CEO Slacks: "Why is March down?" Sarah builds a pivot, exports
                a CSV, writes a paragraph. Thirty minutes. For one question.
              </div>
            </div>
            <div className="rounded-lg border border-neon-fuchsia/20 bg-neon-fuchsia/5 px-4 py-3">
              <div className="text-xs font-mono uppercase text-neon-fuchsia mb-1">
                Try it yourself →
              </div>
              <div className="text-sm text-ink">
                The agent on the right is <em>actually live</em>. Type a
                question. Every answer cites the journal entries it read from.
              </div>
            </div>
          </div>
          <div className="space-y-2 pt-2">
            <div className="text-[10px] font-mono uppercase tracking-wider text-ink-dim">
              Try one of these
            </div>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-full border border-line bg-bg-card px-3 py-1.5 text-xs text-ink-muted hover:border-neon-fuchsia/40 hover:text-ink transition"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-7">
          <div className="glass-strong rounded-2xl shadow-2xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-5 py-3 border-b border-line">
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-neon-fuchsia" />
                <span className="font-mono text-xs text-ink">
                  Fintra AI · GL agent
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Cpu size={11} className="text-ink-dim" />
                <span className="font-mono text-[10px] text-ink-dim">
                  claude · tools: query_journal · search_gl · 4,218 entries
                </span>
              </div>
            </div>

            <div
              ref={scrollRef}
              className="p-6 h-[460px] space-y-4 overflow-y-auto"
            >
              <AnimatePresence initial={false}>
                {msgs.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className={`flex items-start gap-3 ${
                      m.role === "user" ? "flex-row-reverse" : ""
                    }`}
                  >
                    <div
                      className={`grid h-7 w-7 place-items-center rounded-full shrink-0 ${
                        m.role === "user"
                          ? "bg-bg-elev text-xs font-mono"
                          : "bg-gradient-to-br from-neon-cyan to-neon-fuchsia"
                      }`}
                    >
                      {m.role === "user" ? (
                        "S"
                      ) : (
                        <Sparkles size={12} className="text-bg" />
                      )}
                    </div>
                    <div
                      className={`flex-1 max-w-[85%] ${
                        m.role === "user" ? "flex justify-end" : ""
                      }`}
                    >
                      <div
                        className={`px-4 py-3 rounded-2xl ${
                          m.role === "user"
                            ? "bg-bg-elev rounded-tr-sm"
                            : "bg-bg-elev rounded-tl-sm"
                        }`}
                      >
                        <div className="text-sm text-ink whitespace-pre-line leading-relaxed">
                          {m.text}
                        </div>
                        {m.cites && (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {m.cites.map((c) => (
                              <span
                                key={c}
                                className="flex items-center gap-1 rounded-md border border-line bg-bg px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                              >
                                <FileText size={9} />
                                {c}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
                {thinking && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-neon-cyan to-neon-fuchsia">
                      <Sparkles size={12} className="text-bg" />
                    </div>
                    <div className="flex items-center gap-2 px-4 py-3 text-sm text-ink-muted">
                      <span className="flex gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-neon-fuchsia animate-pulse" />
                        <span className="h-1.5 w-1.5 rounded-full bg-neon-fuchsia animate-pulse [animation-delay:200ms]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-neon-fuchsia animate-pulse [animation-delay:400ms]" />
                      </span>
                      <span className="font-mono text-xs">
                        querying GL · scanning entries…
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="border-t border-line px-4 py-3 flex items-center gap-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask the ledger anything…"
                className="flex-1 rounded-lg bg-bg-card border border-line px-3 py-2 text-sm text-ink placeholder:text-ink-dim focus:outline-none focus:border-neon-fuchsia/40"
              />
              <button
                type="submit"
                className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-neon-cyan to-neon-fuchsia hover:scale-105 transition"
              >
                <Send size={14} className="text-bg" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
