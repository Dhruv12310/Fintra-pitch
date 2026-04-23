import { motion } from "framer-motion";

interface Props {
  variant?: "cyan" | "fuchsia" | "emerald" | "trio" | "amber";
  grid?: boolean;
}

export default function BackgroundFX({ variant = "trio", grid = true }: Props) {
  const blobs = {
    cyan: [{ x: "20%", y: "30%", c: "rgba(34,211,238,0.18)" }],
    fuchsia: [{ x: "80%", y: "70%", c: "rgba(232,121,249,0.18)" }],
    emerald: [{ x: "50%", y: "80%", c: "rgba(52,211,153,0.18)" }],
    amber: [{ x: "70%", y: "20%", c: "rgba(251,191,36,0.18)" }],
    trio: [
      { x: "15%", y: "20%", c: "rgba(34,211,238,0.16)" },
      { x: "85%", y: "75%", c: "rgba(232,121,249,0.14)" },
      { x: "60%", y: "30%", c: "rgba(52,211,153,0.10)" },
    ],
  }[variant];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {grid && <div className="absolute inset-0 grid-bg-fade opacity-60" />}
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-[120px]"
          style={{
            left: b.x,
            top: b.y,
            width: 520,
            height: 520,
            background: b.c,
            transform: "translate(-50%, -50%)",
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -20, 30, 0],
          }}
          transition={{ duration: 18 + i * 3, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />
    </div>
  );
}
