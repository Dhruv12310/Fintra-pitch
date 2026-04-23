import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";
import ParticleNet from "../components/ParticleNet";

const word = "Fintra".split("");

export default function Title() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const rotX = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const rotY = useTransform(sx, [-0.5, 0.5], [-8, 8]);
  const tx = useTransform(sx, [-0.5, 0.5], [-30, 30]);
  const ty = useTransform(sy, [-0.5, 0.5], [-20, 20]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#050507]">
      <div className="absolute inset-0">
        <ParticleNet density={90} color="#22d3ee" linkColor="rgba(34,211,238,0.18)" />
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 20%, #050507 80%)",
        }}
      />

      <div className="relative z-10 h-full w-full flex flex-col items-center justify-center px-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="font-mono text-[10px] uppercase tracking-[0.5em] text-ink-dim mb-10"
        >
          · introducing ·
        </motion.div>

        <motion.div
          style={{
            x: tx,
            y: ty,
            rotateX: rotX,
            rotateY: rotY,
            transformPerspective: 1200,
          }}
          className="flex items-center justify-center"
        >
          {word.map((ch, i) => (
            <motion.span
              key={i}
              initial={{ y: 200, opacity: 0, rotateX: -90 }}
              animate={{ y: 0, opacity: 1, rotateX: 0 }}
              transition={{
                delay: 0.5 + i * 0.08,
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display text-[260px] leading-[0.8] tracking-[-0.04em] inline-block"
              style={{
                background:
                  "linear-gradient(180deg, #f5f5f7 0%, #f5f5f7 60%, rgba(232,121,249,0.5) 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                textShadow: "0 0 60px rgba(34,211,238,0.25)",
              }}
            >
              {ch}
            </motion.span>
          ))}
          <motion.span
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[260px] leading-[0.8] tracking-[-0.04em] text-neon-cyan"
          >
            .
          </motion.span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.8 }}
          className="mt-16 max-w-3xl text-center"
        >
          <div className="font-display text-4xl italic text-ink-muted text-balance leading-tight">
            Accounting that <span className="text-neon-cyan not-italic font-mono text-3xl">{"<closes>"}</span> itself.
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4 }}
          className="absolute bottom-32 flex items-center gap-8 text-[10px] uppercase tracking-[0.3em] font-mono text-ink-dim"
        >
          <span className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-neon-cyan animate-pulse" />
            ai-native
          </span>
          <span>/</span>
          <span className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-neon-fuchsia animate-pulse" />
            audit-grade
          </span>
          <span>/</span>
          <span className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-neon-emerald animate-pulse" />
            actually fast
          </span>
        </motion.div>
      </div>
    </div>
  );
}
