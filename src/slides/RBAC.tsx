import { motion } from "framer-motion";
import { Check, Minus, ShieldCheck, Users } from "lucide-react";
import SlideShell from "../components/SlideShell";

const roles = ["Admin", "Controller", "AP Clerk", "Sales", "Viewer"];
const features = [
  { name: "Post journal entries", access: [1, 1, 0, 0, 0] },
  { name: "Approve bills", access: [1, 1, 0, 0, 0] },
  { name: "View payroll", access: [1, 1, 0, 0, 0] },
  { name: "Edit chart of accounts", access: [1, 1, 0, 0, 0] },
  { name: "Create invoices", access: [1, 1, 0, 1, 0] },
  { name: "Run reports", access: [1, 1, 1, 1, 1] },
  { name: "Close period", access: [1, 1, 0, 0, 0] },
  { name: "Manage users", access: [1, 0, 0, 0, 0] },
];

export default function RBAC() {
  return (
    <SlideShell variant="cyan" chapterIndex={7} chapterLabel="Day in the life · 4:40 PM">
      <div className="grid grid-cols-12 gap-12 items-center">
        <div className="col-span-5 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neon-cyan">
            <Users size={14} /> Chapter 04 · Granular RBAC
          </div>
          <h2 className="font-display text-6xl leading-[1] text-balance">
            Permissions that <em className="neon-text">actually</em> work.
          </h2>
          <div className="space-y-3 pt-2">
            <div className="rounded-lg border border-neon-rose/20 bg-neon-rose/5 px-4 py-3">
              <div className="text-xs font-mono uppercase text-neon-rose mb-1">
                The pain
              </div>
              <div className="text-sm text-ink">
                QuickBooks has 5 hardcoded roles. Xero has 7. None map to how
                a real finance team is structured. Bookkeeper ends up with
                payroll access "because it's easier."
              </div>
            </div>
            <div className="rounded-lg border border-neon-cyan/20 bg-neon-cyan/5 px-4 py-3">
              <div className="text-xs font-mono uppercase text-neon-cyan mb-1">
                Fintra
              </div>
              <div className="text-sm text-ink">
                Company-scoped roles with per-feature permissions, enforced
                via Postgres Row-Level Security. Audit log records every
                permission grant. No app-layer filtering. The database itself
                refuses unauthorized queries.
              </div>
            </div>
          </div>
          <div className="flex items-center gap-6 pt-2 text-xs">
            <div>
              <div className="font-mono text-2xl text-neon-cyan">RLS</div>
              <div className="text-ink-dim">Postgres-enforced</div>
            </div>
            <div className="h-8 w-px bg-line" />
            <div>
              <div className="font-mono text-2xl text-neon-cyan">∞</div>
              <div className="text-ink-dim">custom roles</div>
            </div>
            <div className="h-8 w-px bg-line" />
            <div>
              <div className="font-mono text-2xl text-neon-cyan">migration 010</div>
              <div className="text-ink-dim">company_rbac_admin_audit</div>
            </div>
          </div>
        </div>

        <div className="col-span-7">
          <div className="glass-strong rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-neon-cyan" />
                <span className="font-mono text-xs text-ink">
                  /admin/permissions
                </span>
              </div>
              <span className="font-mono text-[10px] text-ink-dim">
                acme-corp · 8 permissions × 5 roles
              </span>
            </div>

            <div className="overflow-hidden rounded-xl border border-line">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-line bg-bg-card">
                    <th className="text-left px-4 py-3 font-mono text-[10px] uppercase tracking-wider text-ink-dim">
                      Permission
                    </th>
                    {roles.map((r) => (
                      <th
                        key={r}
                        className="px-2 py-3 font-mono text-[10px] uppercase tracking-wider text-ink-dim text-center"
                      >
                        {r}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {features.map((f, i) => (
                    <motion.tr
                      key={f.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.06 }}
                      className="border-b border-line/60 last:border-b-0 hover:bg-bg-elev/40"
                    >
                      <td className="px-4 py-2.5 text-ink">{f.name}</td>
                      {f.access.map((a, j) => (
                        <td key={j} className="px-2 py-2.5 text-center">
                          {a ? (
                            <span className="inline-grid h-5 w-5 place-items-center rounded-full bg-neon-cyan/20">
                              <Check size={11} className="text-neon-cyan" />
                            </span>
                          ) : (
                            <span className="inline-grid h-5 w-5 place-items-center rounded-full bg-line/40">
                              <Minus size={11} className="text-ink-dim" />
                            </span>
                          )}
                        </td>
                      ))}
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 rounded-lg border border-line bg-bg-card px-4 py-2.5 flex items-center justify-between text-xs font-mono">
              <span className="text-ink-dim">audit log · last entry</span>
              <span className="text-ink">
                <span className="text-neon-cyan">2026-04-23 09:14</span> ·
                admin@acme.co granted "Run reports" → AP Clerk
              </span>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
