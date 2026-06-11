"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

type AudioContextValue = {
  isMuted: boolean;
  isPlaying: boolean;
  hasStarted: boolean;
  toggleMute: () => void;
  togglePlayPause: () => Promise<void>;
  startAfterInteraction: () => Promise<void>;
};

const RelationshipAudioContext = createContext<AudioContextValue | null>(null);

const TARGET_VOLUME = 0.4;
const FADE_DURATION_MS = 1400;

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const audio = new Audio("/music/music.mp3");
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0;
    audio.setAttribute("playsinline", "true");

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    audioRef.current = audio;

    return () => {
      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
      audio.pause();
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audioRef.current = null;
    };
  }, []);

  const fadeToTargetVolume = useCallback(() => {
    if (!audioRef.current) return;

    if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);

    const steps = 14;
    const increment = TARGET_VOLUME / steps;
    const stepMs = Math.floor(FADE_DURATION_MS / steps);

    fadeIntervalRef.current = setInterval(() => {
      const audio = audioRef.current;
      if (!audio) return;

      const nextVolume = Math.min(TARGET_VOLUME, audio.volume + increment);
      audio.volume = nextVolume;

      if (nextVolume >= TARGET_VOLUME && fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current);
        fadeIntervalRef.current = null;
      }
    }, stepMs);
  }, []);

  const startAfterInteraction = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || hasStarted) return;

    try {
      await audio.play();
      setHasStarted(true);
      fadeToTargetVolume();
    } catch {
      // Mobile browsers may block autoplay until a valid user gesture.
    }
  }, [fadeToTargetVolume, hasStarted]);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  }, []);

  const togglePlayPause = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (audio.paused) {
        await audio.play();
        if (!hasStarted) {
          setHasStarted(true);
          if (audio.volume < TARGET_VOLUME) fadeToTargetVolume();
        }
      } else {
        audio.pause();
      }
    } catch {
      // Ignore interaction errors to avoid breaking the UI.
    }
  }, [fadeToTargetVolume, hasStarted]);

  const value = useMemo<AudioContextValue>(
    () => ({
      isMuted,
      isPlaying,
      hasStarted,
      toggleMute,
      togglePlayPause,
      startAfterInteraction,
    }),
    [hasStarted, isMuted, isPlaying, startAfterInteraction, toggleMute, togglePlayPause],
  );

  return <RelationshipAudioContext.Provider value={value}>{children}</RelationshipAudioContext.Provider>;
}

export function useRelationshipAudio() {
  const context = useContext(RelationshipAudioContext);

  if (!context) {
    throw new Error("useRelationshipAudio must be used inside AudioProvider.");
  }

  return context;
}

