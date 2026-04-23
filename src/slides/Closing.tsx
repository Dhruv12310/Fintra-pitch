import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Mail, Globe, ArrowUpRight, Sparkles } from "lucide-react";
import Confetti from "../components/Confetti";
import ParticleNet from "../components/ParticleNet";
import { sfx } from "../lib/sound";

export default function Closing() {
  const [confetti, setConfetti] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => {
      setConfetti(true);
      sfx.celebrate();
    }, 700);
    const t2 = setTimeout(() => setConfetti(false), 5500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#050507]">
      <div className="absolute inset-0 opacity-60">
        <ParticleNet
          density={70}
          color="#22d3ee"
          linkColor="rgba(34,211,238,0.15)"
        />
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(232,121,249,0.15), transparent 70%)",
        }}
      />

      <Confetti active={confetti} />

      <div className="relative z-10 h-full w-full flex flex-col items-center justify-center px-12">
        <motion.div
          initial={{ scale: 0.4, opacity: 0, rotate: -20 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <motion.div
            className="absolute inset-0 -m-16 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(34,211,238,0.5), rgba(232,121,249,0.3) 40%, transparent 70%)",
            }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <div className="relative grid h-32 w-32 place-items-center rounded-3xl bg-gradient-to-br from-neon-cyan via-neon-fuchsia to-neon-emerald shadow-[0_0_120px_-20px_rgba(34,211,238,0.9)]">
            <span className="font-mono text-6xl font-bold text-bg">F</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-12 font-display text-[120px] leading-[0.9] text-balance text-center max-w-6xl"
        >
          <span className="text-ink-muted">Sarah goes home at </span>
          <em className="neon-text">six.</em>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="mt-8 font-display text-3xl text-ink-muted italic"
        >
          Fintra · accounting that closes itself.
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="mt-12 flex items-center gap-3"
        >
          <a className="flex items-center gap-2 rounded-full border border-line bg-bg-card px-5 py-3 text-sm text-ink hover:border-neon-cyan/40 transition cursor-pointer">
            <Mail size={14} className="text-neon-cyan" />
            <span>founders@fintra.app</span>
          </a>
          <a className="flex items-center gap-2 rounded-full border border-line bg-bg-card px-5 py-3 text-sm text-ink hover:border-neon-fuchsia/40 transition cursor-pointer">
            <Globe size={14} className="text-neon-fuchsia" />
            <span>fintra.app/demo</span>
            <ArrowUpRight size={12} className="text-ink-dim" />
          </a>
          <button
            onClick={() => {
              setConfetti(false);
              setTimeout(() => {
                setConfetti(true);
                sfx.celebrate();
              }, 50);
            }}
            className="flex items-center gap-2 rounded-full border border-neon-fuchsia/30 bg-neon-fuchsia/5 px-5 py-3 text-sm text-ink hover:bg-neon-fuchsia/10 transition"
          >
            <Sparkles size={14} className="text-neon-fuchsia" />
            <span>Encore 🎉</span>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 2.4, duration: 0.8 }}
          className="mt-16 h-[1px] w-32 bg-gradient-to-r from-transparent via-neon-cyan to-transparent"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8 }}
          className="mt-6 font-mono text-[10px] uppercase tracking-[0.4em] text-ink-dim"
        >
          · thank you ·
        </motion.div>
      </div>
    </div>
  );
}
