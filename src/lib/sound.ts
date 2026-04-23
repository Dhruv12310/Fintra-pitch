let ctx: AudioContext | null = null;
let muted = (() => {
  try {
    return localStorage.getItem("fintra-muted") === "1";
  } catch {
    return false;
  }
})();

function getCtx(): AudioContext | null {
  if (muted) return null;
  if (!ctx) {
    try {
      ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch {
      return null;
    }
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

export function setMuted(v: boolean) {
  muted = v;
  try {
    localStorage.setItem("fintra-muted", v ? "1" : "0");
  } catch {}
}

export function isMuted() {
  return muted;
}

function tone(
  freq: number,
  durMs: number,
  type: OscillatorType = "sine",
  gain = 0.06,
  glide?: number
) {
  const ac = getCtx();
  if (!ac) return;
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type;
  o.frequency.value = freq;
  if (glide) {
    o.frequency.exponentialRampToValueAtTime(
      Math.max(40, glide),
      ac.currentTime + durMs / 1000
    );
  }
  g.gain.value = 0;
  g.gain.linearRampToValueAtTime(gain, ac.currentTime + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + durMs / 1000);
  o.connect(g).connect(ac.destination);
  o.start();
  o.stop(ac.currentTime + durMs / 1000 + 0.02);
}

export const sfx = {
  next: () => tone(720, 110, "sine", 0.04, 540),
  prev: () => tone(540, 110, "sine", 0.04, 720),
  pop: () => tone(880, 80, "triangle", 0.05, 1200),
  whoosh: () => {
    tone(220, 320, "sawtooth", 0.025, 60);
    setTimeout(() => tone(180, 220, "sine", 0.02, 90), 40);
  },
  ding: () => {
    tone(880, 200, "sine", 0.05);
    setTimeout(() => tone(1320, 280, "sine", 0.04), 50);
  },
  reject: () => tone(180, 280, "square", 0.05, 80),
  type: () => tone(1400 + Math.random() * 600, 25, "square", 0.012),
  celebrate: () => {
    [523, 659, 784, 1046].forEach((f, i) =>
      setTimeout(() => tone(f, 220, "triangle", 0.06), i * 90)
    );
  },
};
