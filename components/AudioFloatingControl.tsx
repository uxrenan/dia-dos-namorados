"use client";

import { motion } from "framer-motion";
import { useRelationshipAudio } from "@/context/AudioContext";

function SoundBars({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div className="flex h-4 items-end gap-0.5" aria-hidden="true">
      {[0, 1, 2].map((bar) => (
        <motion.span
          key={`bar-${bar}`}
          className="w-0.5 rounded-full bg-[#ff8fab]"
          animate={isPlaying ? { height: [4, 12, 7, 14, 5] } : { height: 4 }}
          transition={{
            duration: 0.9,
            repeat: isPlaying ? Infinity : 0,
            ease: "easeInOut",
            delay: bar * 0.1,
          }}
        />
      ))}
    </div>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function VolumeOnIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-2" aria-hidden="true">
      <path d="M3 10v4h4l5 4V6l-5 4H3z" />
      <path d="M16 9a4 4 0 010 6" />
      <path d="M18.5 6.5a7 7 0 010 11" />
    </svg>
  );
}

function VolumeOffIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-2" aria-hidden="true">
      <path d="M3 10v4h4l5 4V6l-5 4H3z" />
      <path d="M16 9l5 5" />
      <path d="M21 9l-5 5" />
    </svg>
  );
}

export function AudioFloatingControl() {
  const { isMuted, isPlaying, hasStarted, toggleMute, togglePlayPause } = useRelationshipAudio();

  if (!hasStarted) return null;

  return (
    <div className="absolute right-4 top-5 z-40">
      <div className="glass flex items-center gap-2 rounded-2xl px-2 py-2 shadow-lg shadow-black/30">
        <button
          type="button"
          aria-label={isPlaying ? "Pausar musica" : "Tocar musica"}
          onClick={togglePlayPause}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-slate-100 transition hover:bg-white/20"
        >
          {isPlaying ? <SoundBars isPlaying={isPlaying} /> : <PlayIcon />}
        </button>

        <button
          type="button"
          aria-label={isMuted ? "Desmutar musica" : "Mutar musica"}
          onClick={toggleMute}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-slate-100 transition hover:bg-white/20"
        >
          {isMuted ? <VolumeOffIcon /> : <VolumeOnIcon />}
        </button>
      </div>
    </div>
  );
}

