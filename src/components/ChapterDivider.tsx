import { motion } from "framer-motion";

interface Props {
  number: string;
  title: string;
  subtitle: string;
  accent?: "cyan" | "fuchsia" | "emerald" | "amber";
}

const map = {
  cyan: "#22d3ee",
  fuchsia: "#e879f9",
  emerald: "#34d399",
  amber: "#fbbf24",
};

export default function ChapterDivider({
  number,
  title,
  subtitle,
  accent = "cyan",
}: Props) {
  const color = map[accent];
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#050507]">
      <motion.div
        initial={{ scale: 1.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.18 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${color}, transparent 55%)`,
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute inset-0 grid-bg-fade opacity-30"
        style={{ maskImage: "linear-gradient(to bottom, transparent, black, transparent)" }}
      />

      <div className="relative z-10 h-full w-full flex flex-col items-center justify-center px-12">
        {/* Top + Bottom rule lines that animate in */}
        <div className="w-full max-w-5xl flex items-center gap-6 mb-16">
          <motion.div
            initial={{ scaleX: 0, originX: 1 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 0.9 }}
            className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-line"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="font-mono text-[10px] uppercase tracking-[0.5em] text-ink-dim"
          >
            chapter
          </motion.div>
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 0.9 }}
            className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-line"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display tabular-nums text-[300px] leading-[0.85] tracking-[-0.05em]"
          style={{ color, textShadow: `0 0 80px ${color}80` }}
        >
          {number}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.7 }}
          className="mt-2 font-display text-7xl text-ink text-balance text-center"
        >
          {title}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.9 }}
          className="mt-8 max-w-2xl text-center text-lg text-ink-muted italic font-display"
        >
          {subtitle}
        </motion.div>

        <div className="w-full max-w-5xl flex items-center gap-6 mt-16">
          <motion.div
            initial={{ scaleX: 0, originX: 1 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1, duration: 0.9 }}
            className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-line"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2 }}
            className="font-mono text-[10px] uppercase tracking-[0.5em] text-ink-dim"
          >
            ↓ continue
          </motion.div>
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1, duration: 0.9 }}
            className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-line"
          />
        </div>
      </div>
    </div>
  );
}
