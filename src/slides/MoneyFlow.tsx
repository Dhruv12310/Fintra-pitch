import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import SlideShell from "../components/SlideShell";

type Side = "top" | "bottom" | "left" | "right";

interface Node {
  id: string;
  code: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  val: string;
  sub: string;
  delta?: string;
  status: "online" | "active" | "alert";
  accent: string;
}

interface Edge {
  from: string;
  fromSide: Side;
  to: string;
  toSide: Side;
  rate: string;
  flow: number;
  color: string;
}

const NODES: Node[] = [
  { id: "rev",  code: "4000", label: "REVENUE",          x: 30,  y: 60,  w: 168, h: 76, val: "$248,400", sub: "MRR · Q1",          delta: "+12.4%",   status: "active", accent: "#34d399" },
  { id: "ar",   code: "1200", label: "ACCTS RECEIVABLE", x: 268, y: 60,  w: 184, h: 76, val: "$312,180", sub: "outstanding 30d",   delta: "DSO 24d",  status: "active", accent: "#22d3ee" },
  { id: "tax",  code: "2200", label: "TAX PAYABLE",      x: 700, y: 60,  w: 152, h: 76, val: "$42,180",  sub: "Q1 accrued",        status: "online", accent: "#fbbf24" },
  { id: "cash", code: "1010", label: "CASH",             x: 432, y: 252, w: 200, h: 104, val: "$1,847,290", sub: "+$120k MoM",      delta: "10.1mo runway", status: "active", accent: "#22d3ee" },
  { id: "eq",   code: "3000", label: "EQUITY",           x: 700, y: 270, w: 152, h: 76, val: "$1.20M",   sub: "retained earnings", status: "online", accent: "#34d399" },
  { id: "exp",  code: "5000", label: "EXPENSES",         x: 30,  y: 432, w: 168, h: 76, val: "$182,400", sub: "burn / mo",         delta: "+4.1%",    status: "alert",  accent: "#fb7185" },
  { id: "ap",   code: "2010", label: "ACCTS PAYABLE",    x: 268, y: 432, w: 184, h: 76, val: "$98,300",  sub: "due 30d",           status: "online", accent: "#fbbf24" },
  { id: "fx",   code: "7400", label: "FX REALIZED",      x: 700, y: 432, w: 152, h: 76, val: "+$215.24", sub: "EUR · USD",         status: "online", accent: "#e879f9" },
];

const EDGES: Edge[] = [
  { from: "rev",  fromSide: "right",  to: "ar",   toSide: "left",   rate: "billings",     flow: 1.0, color: "#22d3ee" },
  { from: "ar",   fromSide: "right",  to: "cash", toSide: "top",    rate: "collections",  flow: 0.9, color: "#22d3ee" },
  { from: "cash", fromSide: "top",    to: "tax",  toSide: "bottom", rate: "remittance",   flow: 0.3, color: "#fbbf24" },
  { from: "cash", fromSide: "right",  to: "eq",   toSide: "left",   rate: "retained",     flow: 0.5, color: "#34d399" },
  { from: "cash", fromSide: "bottom", to: "ap",   toSide: "right",  rate: "disbursement", flow: 0.7, color: "#fbbf24" },
  { from: "ap",   fromSide: "left",   to: "exp",  toSide: "right",  rate: "expense recog",flow: 0.6, color: "#fb7185" },
  { from: "cash", fromSide: "right",  to: "fx",   toSide: "top",    rate: "fx variance",  flow: 0.2, color: "#e879f9" },
];

const VBOX = { w: 880, h: 540 };

function anchor(n: Node, side: Side): [number, number] {
  switch (side) {
    case "top":    return [n.x + n.w / 2, n.y];
    case "bottom": return [n.x + n.w / 2, n.y + n.h];
    case "left":   return [n.x, n.y + n.h / 2];
    case "right":  return [n.x + n.w, n.y + n.h / 2];
  }
}

function step(side: Side, x: number, y: number, d = 28): [number, number] {
  if (side === "right")  return [x + d, y];
  if (side === "left")   return [x - d, y];
  if (side === "top")    return [x, y - d];
  return [x, y + d];
}

function route(a: Node, aSide: Side, b: Node, bSide: Side): [number, number][] {
  const [ax, ay] = anchor(a, aSide);
  const [bx, by] = anchor(b, bSide);
  const [cx, cy] = step(aSide, ax, ay);
  const [dx, dy] = step(bSide, bx, by);
  const aHorz = aSide === "left" || aSide === "right";
  const elbow: [number, number] = aHorz ? [cx, dy] : [dx, cy];
  return [[ax, ay], [cx, cy], elbow, [dx, dy], [bx, by]];
}

function pathLength(p: [number, number][]) {
  let L = 0;
  for (let i = 1; i < p.length; i++) {
    L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
  }
  return L;
}

function sample(p: [number, number][], t: number): { x: number; y: number; ang: number } {
  const L = pathLength(p);
  let target = t * L;
  for (let i = 1; i < p.length; i++) {
    const [x1, y1] = p[i - 1];
    const [x2, y2] = p[i];
    const seg = Math.hypot(x2 - x1, y2 - y1);
    if (target <= seg) {
      const k = target / seg;
      return { x: x1 + (x2 - x1) * k, y: y1 + (y2 - y1) * k, ang: Math.atan2(y2 - y1, x2 - x1) };
    }
    target -= seg;
  }
  const last = p[p.length - 1];
  return { x: last[0], y: last[1], ang: 0 };
}

const tickerSeed = [
  { t: "23:59:58.412", from: "STRIPE",  to: "AR.1200",  amt: "+$12,400.00", ref: "INV-2241",  c: "#22d3ee" },
  { t: "23:59:55.108", from: "AWS",     to: "EXP.6010", amt: "−$2,847.13",  ref: "MAR-CMP",   c: "#fb7185" },
  { t: "23:59:51.220", from: "BNP-EU",  to: "CASH.1010",amt: "+$15,395.64", ref: "WIRE-EUR",  c: "#34d399" },
  { t: "23:59:48.901", from: "PAYROLL", to: "AP.2010",  amt: "−$48,200.00", ref: "ACH-04823", c: "#fbbf24" },
  { t: "23:59:44.330", from: "INTUIT",  to: "EXP.5400", amt: "−$425.00",    ref: "SUB-MTH",   c: "#fb7185" },
  { t: "23:59:39.778", from: "GLOBEX",  to: "AR.1200",  amt: "+$8,000.00",  ref: "RTNR-Q2",   c: "#22d3ee" },
  { t: "23:59:35.014", from: "ECB-FX",  to: "FX.7400",  amt: "+$215.24",    ref: "EUR-USD",   c: "#e879f9" },
  { t: "23:59:31.502", from: "STRIPE",  to: "AR.1200",  amt: "+$1,440.00",  ref: "INV-2244",  c: "#22d3ee" },
  { t: "23:59:27.119", from: "VANTA",   to: "EXP.6020", amt: "−$1,225.50",  ref: "ANNUAL",    c: "#fb7185" },
];

export default function MoneyFlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tps, setTps] = useState(2.4);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const wrap = wrapRef.current!;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const r = wrap.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(r.width * dpr));
      canvas.height = Math.max(1, Math.floor(r.height * dpr));
      canvas.style.width = `${r.width}px`;
      canvas.style.height = `${r.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    type P = { e: number; t: number; speed: number; size: number };
    let particles: P[] = [];
    let lastSpawn = 0;
    let lastTpsUpdate = 0;
    let ticks = 0;

    const idMap: Record<string, Node> = {};
    NODES.forEach((n) => (idMap[n.id] = n));
    const routes = EDGES.map((e) => ({
      pts: route(idMap[e.from], e.fromSide, idMap[e.to], e.toSide),
      e,
    }));

    const draw = (now: number) => {
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      const sx = W / VBOX.w;
      const sy = H / VBOX.h;
      const s = Math.min(sx, sy);
      const ox = (W - VBOX.w * s) / 2;
      const oy = (H - VBOX.h * s) / 2;
      const X = (x: number) => ox + x * s;
      const Y = (y: number) => oy + y * s;

      ctx.clearRect(0, 0, W, H);

      // -- Engineering grid (minor 24, major 96) --
      ctx.lineWidth = 0.5;
      ctx.strokeStyle = "rgba(255,255,255,0.035)";
      for (let gx = 0; gx <= VBOX.w; gx += 24) {
        ctx.beginPath();
        ctx.moveTo(X(gx), Y(0));
        ctx.lineTo(X(gx), Y(VBOX.h));
        ctx.stroke();
      }
      for (let gy = 0; gy <= VBOX.h; gy += 24) {
        ctx.beginPath();
        ctx.moveTo(X(0), Y(gy));
        ctx.lineTo(X(VBOX.w), Y(gy));
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(255,255,255,0.075)";
      for (let gx = 0; gx <= VBOX.w; gx += 96) {
        ctx.beginPath();
        ctx.moveTo(X(gx), Y(0));
        ctx.lineTo(X(gx), Y(VBOX.h));
        ctx.stroke();
      }
      for (let gy = 0; gy <= VBOX.h; gy += 96) {
        ctx.beginPath();
        ctx.moveTo(X(0), Y(gy));
        ctx.lineTo(X(VBOX.w), Y(gy));
        ctx.stroke();
      }

      // axis tick marks (top + left)
      ctx.fillStyle = "rgba(255,255,255,0.18)";
      ctx.font = "9px ui-monospace, monospace";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      for (let gx = 96; gx <= VBOX.w; gx += 96) {
        ctx.fillText(String(gx).padStart(3, "0"), X(gx) + 2, Y(2));
      }
      ctx.textBaseline = "middle";
      for (let gy = 96; gy <= VBOX.h; gy += 96) {
        ctx.fillText(String(gy).padStart(3, "0"), X(2), Y(gy));
      }

      // -- CAD registration corner marks --
      const cm = 14;
      ctx.strokeStyle = "rgba(245,245,247,0.4)";
      ctx.lineWidth = 1;
      [
        [X(0), Y(0), 1, 1],
        [X(VBOX.w), Y(0), -1, 1],
        [X(0), Y(VBOX.h), 1, -1],
        [X(VBOX.w), Y(VBOX.h), -1, -1],
      ].forEach(([cx, cy, dx, dy]) => {
        ctx.beginPath();
        ctx.moveTo(cx, cy + cm * dy);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx + cm * dx, cy);
        ctx.stroke();
      });

      // -- Edges (orthogonal polylines) --
      for (const r of routes) {
        const pts = r.pts;
        ctx.strokeStyle = r.e.color + "30";
        ctx.lineWidth = 1;
        ctx.lineCap = "square";
        ctx.beginPath();
        for (let i = 0; i < pts.length; i++) {
          const [px, py] = pts[i];
          if (i === 0) ctx.moveTo(X(px), Y(py));
          else ctx.lineTo(X(px), Y(py));
        }
        ctx.stroke();

        // arrowhead at end
        const a = pts[pts.length - 2];
        const b = pts[pts.length - 1];
        const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
        const ah = 6;
        ctx.fillStyle = r.e.color + "cc";
        ctx.beginPath();
        ctx.moveTo(X(b[0]), Y(b[1]));
        ctx.lineTo(X(b[0]) - ah * Math.cos(ang - 0.4), Y(b[1]) - ah * Math.sin(ang - 0.4));
        ctx.lineTo(X(b[0]) - ah * Math.cos(ang + 0.4), Y(b[1]) - ah * Math.sin(ang + 0.4));
        ctx.closePath();
        ctx.fill();

        // edge label at midpoint of central segment
        const mid = pts[2];
        ctx.fillStyle = "rgba(245,245,247,0.45)";
        ctx.font = "9px ui-monospace, monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(r.e.rate.toUpperCase(), X(mid[0]), Y(mid[1] - 8));
      }

      // -- Spawn packets --
      if (now - lastSpawn > 200) {
        lastSpawn = now;
        for (let i = 0; i < routes.length; i++) {
          if (Math.random() < routes[i].e.flow * 0.6) {
            particles.push({ e: i, t: 0, speed: 0.0028 + Math.random() * 0.0016, size: 5 + Math.random() * 3 });
            ticks++;
          }
        }
      }
      if (now - lastTpsUpdate > 1200) {
        lastTpsUpdate = now;
        setTps(parseFloat((1 + ticks / 1.5).toFixed(1)));
        ticks = 0;
      }

      // -- Particles (packet rectangles aligned to direction) --
      particles = particles.filter((p) => p.t < 1);
      for (const p of particles) {
        p.t += p.speed;
        const r = routes[p.e];
        const sm = sample(r.pts, p.t);
        const px = X(sm.x);
        const py = Y(sm.y);

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(sm.ang);

        // glow
        ctx.shadowBlur = 8;
        ctx.shadowColor = r.e.color;
        ctx.fillStyle = r.e.color;
        ctx.fillRect(-p.size, -1.2, p.size * 2, 2.4);

        // bright head
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#f5f5f7";
        ctx.fillRect(p.size - 2, -1.2, 2, 2.4);

        ctx.restore();
      }

      raf = requestAnimationFrame(draw);
    };
    let raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  // node positions for HTML overlay
  const overlayStyle = (n: Node): React.CSSProperties => ({
    position: "absolute",
    left: `${(n.x / VBOX.w) * 100}%`,
    top: `${(n.y / VBOX.h) * 100}%`,
    width: `${(n.w / VBOX.w) * 100}%`,
    height: `${(n.h / VBOX.h) * 100}%`,
  });

  return (
    <SlideShell variant="trio" chapterIndex={4} chapterLabel="The flow" eyebrow="GL · live" grid={false}>
      <div className="space-y-3">
        {/* Telemetry strip */}
        <div className="flex items-center justify-between rounded-md border border-line bg-bg-card/60 px-4 py-2 font-mono text-[10px] uppercase tracking-wider">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5 text-neon-emerald">
              <span className="h-1.5 w-1.5 rounded-full bg-neon-emerald animate-pulse" />
              SYS · ONLINE
            </span>
            <span className="text-ink-dim">REGION <span className="text-ink">us-east-1</span></span>
            <span className="text-ink-dim">TENANT <span className="text-ink">acme-corp</span></span>
            <span className="text-ink-dim">PERIOD <span className="text-ink">2026 Q1</span></span>
            <span className="text-ink-dim">ENTRIES <span className="text-ink">4,218</span></span>
            <span className="text-ink-dim">TPS <span className="text-neon-cyan tabular-nums">{tps.toFixed(1)}</span></span>
            <span className="text-ink-dim">P50 <span className="text-ink">12ms</span></span>
            <span className="text-ink-dim">DRIFT <span className="text-neon-emerald">$0.00</span></span>
          </div>
          <div className="text-ink-dim">
            BUILD <span className="text-ink">m027.026</span> · <span className="text-ink">{new Date().toISOString().slice(11, 19)} UTC</span>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-3 h-[600px]">
          {/* Schematic canvas + overlays */}
          <div className="col-span-9 relative rounded-md border border-line bg-[#080810] overflow-hidden">
            <div ref={wrapRef} className="absolute inset-0">
              <canvas ref={canvasRef} className="absolute inset-0" />

              {/* Nodes overlay (sharp HTML cards) */}
              {NODES.map((n) => (
                <NodeCard key={n.id} n={n} style={overlayStyle(n)} />
              ))}
            </div>

            {/* Schematic frame label (top-left) */}
            <div className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-wider text-ink-dim">
              <span className="text-ink">SCH-001</span> · GL.acme-corp · double-entry network · scale 1:1
            </div>

            {/* Coordinate readout (bottom-left) */}
            <div className="absolute bottom-3 left-3 font-mono text-[9px] uppercase tracking-wider text-ink-dim">
              VIEWPORT <span className="text-ink">{VBOX.w} × {VBOX.h}</span> · GRID <span className="text-ink">24px / 96px</span>
            </div>
            {/* Click hint (bottom-right) */}
            <div className="absolute bottom-3 right-3 font-mono text-[9px] uppercase tracking-wider text-ink-dim flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-neon-cyan animate-pulse" />
              packets = live journal lines
            </div>
          </div>

          {/* Right rail · live ledger ticker */}
          <div className="col-span-3 rounded-md border border-line bg-[#080810] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between border-b border-line px-3 py-2 font-mono text-[10px] uppercase tracking-wider">
              <span className="text-ink">LEDGER STREAM</span>
              <span className="text-ink-dim flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan animate-pulse" />
                LIVE
              </span>
            </div>
            <div className="relative flex-1 overflow-hidden">
              <motion.div
                animate={{ y: [0, -tickerSeed.length * 56] }}
                transition={{ duration: tickerSeed.length * 3.6, ease: "linear", repeat: Infinity }}
                className="absolute top-0 left-0 right-0"
              >
                {[...tickerSeed, ...tickerSeed].map((row, i) => (
                  <div key={i} className="border-b border-line/60 px-3 py-2.5 font-mono text-[10.5px] leading-tight">
                    <div className="flex items-center justify-between">
                      <span className="text-ink-dim tabular-nums">{row.t}</span>
                      <span style={{ color: row.c }} className="tabular-nums font-semibold">{row.amt}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 text-[10px] text-ink-muted">
                      <span className="text-ink truncate">{row.from}</span>
                      <span className="text-ink-dim">→</span>
                      <span className="text-ink truncate">{row.to}</span>
                      <span className="ml-auto text-ink-dim">{row.ref}</span>
                    </div>
                  </div>
                ))}
              </motion.div>
              <div className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#080810] to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#080810] to-transparent" />
            </div>
            <div className="border-t border-line px-3 py-2 font-mono text-[9px] uppercase tracking-wider text-ink-dim flex items-center justify-between">
              <span>BUFFER 256</span>
              <span>RETAIN 90d</span>
            </div>
          </div>
        </div>

        {/* Bottom narrative strip */}
        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-9 grid grid-cols-3 gap-3">
            <Capsule k="$1.84M" l="moving through cash this month" c="text-neon-cyan" />
            <Capsule k="4,218" l="journal lines posted Q1" c="text-ink" />
            <Capsule k="0.00" l="reconciliation drift" c="text-neon-emerald" />
          </div>
          <div className="col-span-3 rounded-md border border-line bg-bg-card px-4 py-3">
            <div className="font-mono text-[9px] uppercase tracking-wider text-ink-dim">Why it matters</div>
            <div className="text-[12px] text-ink-muted leading-snug mt-1">
              Money is a typed graph. The agent walks edges. The auditor reads them.
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

function NodeCard({ n, style }: { n: Node; style: React.CSSProperties }) {
  const statusColor =
    n.status === "active" ? n.accent : n.status === "alert" ? "#fb7185" : "rgba(245,245,247,0.4)";

  return (
    <div style={style}>
      <div
        className="relative h-full w-full rounded-[3px] border bg-[#0a0a12] overflow-hidden"
        style={{
          borderColor: n.status === "active" ? `${n.accent}80` : "rgba(255,255,255,0.12)",
          boxShadow:
            n.status === "active"
              ? `0 0 0 1px ${n.accent}25, 0 8px 32px -16px ${n.accent}55`
              : "0 4px 16px -8px rgba(0,0,0,0.6)",
        }}
      >
        {/* corner marks */}
        <CornerTick pos="tl" />
        <CornerTick pos="tr" />
        <CornerTick pos="bl" />
        <CornerTick pos="br" />

        {/* header row: code + label + status */}
        <div className="flex items-center justify-between px-2.5 pt-1.5 font-mono text-[9px] uppercase tracking-wider">
          <span className="flex items-center gap-1.5">
            <span style={{ color: n.accent }}>{n.code}</span>
            <span className="text-ink-dim">·</span>
            <span className="text-ink">{n.label}</span>
          </span>
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{
              background: statusColor,
              boxShadow: n.status === "active" ? `0 0 6px ${statusColor}` : "none",
            }}
          />
        </div>

        {/* divider */}
        <div className="mx-2.5 mt-1 h-px bg-line" />

        {/* value */}
        <div className="px-2.5 pt-1">
          <div className="font-mono text-[15px] text-ink tabular-nums leading-none">
            {n.val}
          </div>
          <div className="mt-1 flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-wider text-ink-dim">
              {n.sub}
            </span>
            {n.delta && (
              <span
                className="font-mono text-[9px] tabular-nums"
                style={{ color: n.accent }}
              >
                {n.delta}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function CornerTick({ pos }: { pos: "tl" | "tr" | "bl" | "br" }) {
  const cls = {
    tl: "top-0 left-0 border-t border-l",
    tr: "top-0 right-0 border-t border-r",
    bl: "bottom-0 left-0 border-b border-l",
    br: "bottom-0 right-0 border-b border-r",
  }[pos];
  return (
    <span
      className={`absolute h-1.5 w-1.5 ${cls}`}
      style={{ borderColor: "rgba(245,245,247,0.4)" }}
    />
  );
}

function Capsule({ k, l, c }: { k: string; l: string; c: string }) {
  return (
    <div className="rounded-md border border-line bg-bg-card px-4 py-3">
      <div className={`font-mono text-2xl tabular-nums ${c}`}>{k}</div>
      <div className="text-[11px] text-ink-muted mt-0.5">{l}</div>
    </div>
  );
}
