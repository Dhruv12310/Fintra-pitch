import { useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { isMuted, setMuted, sfx } from "../lib/sound";

export default function SoundToggle() {
  const [m, setM] = useState(isMuted());
  return (
    <button
      onClick={() => {
        const next = !m;
        setMuted(next);
        setM(next);
        if (!next) sfx.pop();
      }}
      title={m ? "Unmute (M)" : "Mute (M)"}
      className="pointer-events-auto grid h-9 w-9 place-items-center rounded-full border border-line bg-bg-card text-ink-muted backdrop-blur-xl transition hover:border-neon-cyan/40 hover:text-ink"
    >
      {m ? <VolumeX size={14} /> : <Volume2 size={14} />}
    </button>
  );
}
