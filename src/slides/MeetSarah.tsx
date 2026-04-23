import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SlideShell from "../components/SlideShell";

const journey = [
  { time: "9:02", task: "Bank reconciliation", pain: "4 hrs across 8 spreadsheets" },
  { time: "11:30", task: '"Why did revenue drop?"', pain: "30-min pivot, no audit trail" },
  { time: "14:15", task: "Period close", pain: "Junior posts to closed period, panic" },
  { time: "16:40", task: "Permissions audit", pain: "Bookkeeper has payroll access" },
  { time: "18:20", task: "EU wire booking", pain: "Manual FX, copy-paste from XE.com" },
  { time: "20:00", task: "CEO dashboard request", pain: "Built in Excel, emailed PDF" },
];

export default function MeetSarah() {
  return (
    <SlideShell variant="fuchsia" chapterIndex={3} chapterLabel="Day in the life">
      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-5 space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-mono text-xs uppercase tracking-[0.22em] text-neon-fuchsia"
          >
            Meet Sarah
          </motion.div>
          <h2 className="font-display text-7xl leading-[1] text-balance">
            One day in the life of a <em className="neon-text">controller</em>.
          </h2>
          <p className="text-lg text-ink-muted leading-relaxed max-w-md">
            Six pain points, six lost hours. Fintra solves all of them in one
            integrated, AI-native general ledger.
          </p>
          <div className="pt-4 flex items-center gap-3 text-sm text-ink-dim">
            <span>Walk through her day with us</span>
            <ArrowRight size={16} className="text-neon-fuchsia" />
          </div>
        </div>

        <div className="col-span-7">
          <div className="space-y-2">
            {journey.map((j, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.08 }}
                className="group flex items-center gap-5 rounded-xl border border-line bg-bg-card px-5 py-4 hover:border-neon-fuchsia/30 transition"
              >
                <span className="font-mono text-sm text-neon-fuchsia min-w-[48px]">
                  {j.time}
                </span>
                <div className="h-8 w-px bg-line" />
                <div className="flex-1">
                  <div className="text-base text-ink">{j.task}</div>
                  <div className="text-sm text-ink-dim mt-0.5">{j.pain}</div>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-dim">
                  CH {String(i + 1).padStart(2, "0")}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
