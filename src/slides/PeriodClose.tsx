import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Lock, ShieldCheck, X, Database } from "lucide-react";
import SlideShell from "../components/SlideShell";

export default function PeriodClose() {
  const [step, setStep] = useState(0);
  // 0: form, 1: submitted, 2: rejected

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 2000);
    const t2 = setTimeout(() => setStep(2), 3400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <SlideShell variant="emerald" chapterIndex={6} chapterLabel="Day in the life · 2:15 PM">
      <div className="grid grid-cols-12 gap-12 items-center">
        <div className="col-span-5 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neon-emerald">
            <Lock size={14} /> Chapter 03 · Period close enforcement
          </div>
          <h2 className="font-display text-6xl leading-[1] text-balance">
            Closed means <em className="text-neon-emerald">closed.</em>
          </h2>
          <div className="space-y-3 pt-2">
            <div className="rounded-lg border border-neon-rose/20 bg-neon-rose/5 px-4 py-3">
              <div className="text-xs font-mono uppercase text-neon-rose mb-1">
                The pain
              </div>
              <div className="text-sm text-ink">
                Junior bookkeeper posts a JE to a closed period. QuickBooks
                allows it with a soft warning. Auditors find it 3 months later.
                Restate, re-file, panic.
              </div>
            </div>
            <div className="rounded-lg border border-neon-emerald/20 bg-neon-emerald/5 px-4 py-3">
              <div className="text-xs font-mono uppercase text-neon-emerald mb-1">
                Fintra
              </div>
              <div className="text-sm text-ink">
                Close sentinel enforces immutability at the database level.
                Not a CHECK constraint, but a trigger that <em>cannot</em> be
                bypassed by app code. Posted entries are reversible, not
                deletable.
              </div>
            </div>
          </div>
          <div className="flex items-center gap-6 pt-2 text-xs">
            <div>
              <div className="font-mono text-2xl text-neon-emerald">DB-level</div>
              <div className="text-ink-dim">enforcement</div>
            </div>
            <div className="h-8 w-px bg-line" />
            <div>
              <div className="font-mono text-2xl text-neon-emerald">SOC 2</div>
              <div className="text-ink-dim">audit-ready</div>
            </div>
            <div className="h-8 w-px bg-line" />
            <div>
              <div className="font-mono text-2xl text-neon-emerald">migration 024</div>
              <div className="text-ink-dim">close_sentinel.sql</div>
            </div>
          </div>
        </div>

        <div className="col-span-7 space-y-3">
          <div className="glass-strong rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-line">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-ink">
                  POST /journals
                </span>
              </div>
              <span className="font-mono text-[10px] text-ink-dim">
                user: intern@acme.co · role: bookkeeper
              </span>
            </div>

            <div className="p-5 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <Field label="Date" value="2026-01-15" warn={step >= 1} />
                <Field label="Period" value="Q1 2026 · CLOSED" warn={step >= 1} />
                <Field label="Account" value="6010 · Travel" />
                <Field label="Amount" value="$1,240.00" />
              </div>
              <div className="text-sm text-ink-muted">
                <span className="text-ink-dim">Memo · </span>"Reimbursement for
                Jan trip, forgot to file"
              </div>
            </div>

            <div className="border-t border-line px-5 py-3 flex items-center justify-between">
              <span className="font-mono text-[10px] text-ink-dim">
                {step === 0 && "ready to submit"}
                {step === 1 && "submitting…"}
                {step === 2 && "rejected by close_sentinel trigger"}
              </span>
              <button
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                  step === 0
                    ? "bg-ink text-bg"
                    : step === 1
                    ? "bg-neon-amber/20 text-neon-amber"
                    : "bg-neon-rose/20 text-neon-rose"
                }`}
              >
                {step === 0 && "Post entry"}
                {step === 1 && "Posting…"}
                {step === 2 && "Blocked"}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-neon-rose/30 bg-neon-rose/5 p-5"
              >
                <div className="flex items-start gap-3">
                  <div className="grid h-8 w-8 place-items-center rounded-full bg-neon-rose/20 shrink-0">
                    <X size={16} className="text-neon-rose" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-ink">
                      Trigger fired · close_sentinel_check
                    </div>
                    <div className="font-mono text-xs text-ink-muted mt-1">
                      ERROR: cannot insert journal_lines for period 2026-Q1 ·
                      period status = CLOSED · sealed at 2026-04-02 09:14 UTC
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-xs text-ink-dim">
                      <Database size={11} />
                      <span>
                        Enforced by Postgres trigger on journal_lines INSERT.
                        Cannot be bypassed by API or admin UI.
                      </span>
                    </div>
                  </div>
                  <ShieldCheck
                    size={16}
                    className="text-neon-emerald shrink-0"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </SlideShell>
  );
}

function Field({ label, value, warn }: { label: string; value: string; warn?: boolean }) {
  return (
    <div
      className={`rounded-lg border px-3 py-2 ${
        warn ? "border-neon-rose/40 bg-neon-rose/5" : "border-line bg-bg-card"
      }`}
    >
      <div className="text-[10px] uppercase font-mono text-ink-dim">{label}</div>
      <div className={`text-sm ${warn ? "text-neon-rose" : "text-ink"}`}>
        {value}
      </div>
    </div>
  );
}
