import { useEffect, useRef } from "react";

interface Props {
  active: boolean;
}

export default function Confetti({ active }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = devicePixelRatio || 1;
    const w = (canvas.width = window.innerWidth * dpr);
    const h = (canvas.height = window.innerHeight * dpr);
    ctx.scale(dpr, dpr);

    const colors = ["#22d3ee", "#e879f9", "#34d399", "#fbbf24", "#fb7185", "#f5f5f7"];
    type P = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      g: number;
      rot: number;
      vr: number;
      w: number;
      h: number;
      c: string;
      a: number;
      shape: "rect" | "circle";
    };

    const W = window.innerWidth;
    const H = window.innerHeight;
    const burst = (count: number, ox: number, oy: number, power: number): P[] =>
      Array.from({ length: count }, () => {
        const angle = Math.random() * Math.PI * 2;
        const v = Math.random() * power + 4;
        return {
          x: ox,
          y: oy,
          vx: Math.cos(angle) * v,
          vy: Math.sin(angle) * v - 5,
          g: 0.18,
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.3,
          w: 6 + Math.random() * 10,
          h: 8 + Math.random() * 12,
          c: colors[Math.floor(Math.random() * colors.length)],
          a: 1,
          shape: Math.random() > 0.5 ? "rect" : "circle",
        };
      });

    let particles: P[] = [
      ...burst(180, W * 0.2, H * 0.55, 12),
      ...burst(180, W * 0.8, H * 0.55, 12),
      ...burst(120, W * 0.5, H * 0.4, 14),
    ];

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      particles = particles.filter((p) => p.a > 0.02 && p.y < H + 50);
      for (const p of particles) {
        p.vy += p.g;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.99;
        p.rot += p.vr;
        if (p.y > H * 0.8) p.a -= 0.012;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.a);
        ctx.fillStyle = p.c;
        if (p.shape === "rect") {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      if (particles.length > 0) raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [active]);

  if (!active) return null;
  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[60] h-screen w-screen"
    />
  );
}
