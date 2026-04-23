import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Nav from "./components/Nav";
import CursorGlow from "./components/CursorGlow";
import { slides } from "./slides";
import { sfx, setMuted, isMuted } from "./lib/sound";

export default function App() {
  const [index, setIndex] = useState(() => {
    const hash = parseInt(window.location.hash.replace("#", ""), 10);
    return Number.isFinite(hash) && hash >= 1 && hash <= slides.length
      ? hash - 1
      : 0;
  });

  const next = useCallback(() => {
    setIndex((i) => {
      const n = Math.min(i + 1, slides.length - 1);
      if (n !== i) sfx.next();
      return n;
    });
  }, []);
  const prev = useCallback(() => {
    setIndex((i) => {
      const n = Math.max(i - 1, 0);
      if (n !== i) sfx.prev();
      return n;
    });
  }, []);
  const jump = useCallback((i: number) => {
    setIndex(i);
    sfx.pop();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      } else if (e.key === "Home") setIndex(0);
      else if (e.key === "End") setIndex(slides.length - 1);
      else if (e.key.toLowerCase() === "m") {
        setMuted(!isMuted());
        sfx.pop();
      } else if (e.key >= "0" && e.key <= "9") {
        const n = parseInt(e.key, 10);
        if (n > 0 && n <= slides.length) setIndex(n - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  useEffect(() => {
    window.location.hash = String(index + 1);
  }, [index]);

  const Slide = slides[index].Component;

  return (
    <div className="relative h-full w-full">
      <CursorGlow />
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0"
        >
          <Slide />
        </motion.div>
      </AnimatePresence>
      <Nav
        index={index}
        total={slides.length}
        onPrev={prev}
        onNext={next}
        onJump={jump}
        title={slides[index].title}
      />
    </div>
  );
}
