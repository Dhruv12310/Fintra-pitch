import { motion } from "framer-motion";
import ParticleNet from "../components/ParticleNet";

const phrases = [
  { txt: "What if", italic: true, color: "text-ink-muted" },
  { txt: "your books", italic: false, color: "text-ink" },
  { txt: "closed", italic: true, color: "text-neon-cyan" },
  { txt: "themselves?", italic: true, color: "text-neon-fuchsia" },
];

export default function BigIdea() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#050507]">
      <div className="absolute inset-0 opacity-50">
        <ParticleNet
          density={45}
          color="#e879f9"
          linkColor="rgba(232,121,249,0.16)"
          speed={0.2}
        />
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(34,211,238,0.10), transparent 70%)",
        }}
      />

      <div className="relative z-10 h-full w-full flex flex-col items-center justify-center px-12">
        <motion.div
          initial={{ opacity: 0, letterSpacing: "0.6em" }}
          animate={{ opacity: 1, letterSpacing: "0.5em" }}
          transition={{ delay: 0.2, duration: 1 }}
          className="font-mono text-[10px] uppercase text-ink-dim mb-12"
        >
          a thought experiment
        </motion.div>

        <div className="font-display text-[120px] leading-[1] text-balance text-center max-w-6xl">
          {phrases.map((p, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40, filter: "blur(20px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                delay: 0.6 + i * 0.45,
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`${p.color} ${p.italic ? "italic font-display" : ""} inline-block mr-6`}
            >
              {p.txt}
            </motion.span>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 3, duration: 0.8 }}
          className="mt-20 h-[1px] w-32 bg-gradient-to-r from-transparent via-neon-cyan to-transparent"
        />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.4, duration: 0.6 }}
          className="mt-10 max-w-xl text-center text-lg text-ink-muted leading-relaxed"
        >
          Not "AI-assisted." Not "smart bookkeeping."
          <br />
          <span className="text-ink">A general ledger that runs itself</span>, and
          asks for help only when something doesn't tie out.
        </motion.div>
      </div>
    </div>
  );
}
