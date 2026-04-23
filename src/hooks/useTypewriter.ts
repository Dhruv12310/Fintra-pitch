import { useEffect, useState } from "react";

export function useTypewriter(text: string, speed = 28, startDelay = 0) {
  const [out, setOut] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setOut("");
    setDone(false);
    let i = 0;
    let raf: number;
    let cancelled = false;

    const start = setTimeout(() => {
      const tick = () => {
        if (cancelled) return;
        i++;
        setOut(text.slice(0, i));
        if (i < text.length) {
          raf = window.setTimeout(tick, speed) as unknown as number;
        } else {
          setDone(true);
        }
      };
      tick();
    }, startDelay);

    return () => {
      cancelled = true;
      clearTimeout(start);
      clearTimeout(raf);
    };
  }, [text, speed, startDelay]);

  return { out, done };
}
