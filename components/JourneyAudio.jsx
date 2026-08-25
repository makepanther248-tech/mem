"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";

const JourneyAudioContext = createContext({
  play: () => {},
  pause: () => {},
  isPlaying: false,
});

export function useJourneyAudio() {
  return useContext(JourneyAudioContext);
}

export default function JourneyAudio() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const ensurePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.4;
    audio.loop = true;
    audio.muted = false;

    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  useEffect(() => {
    const handleFirstInteraction = () => {
      ensurePlayback();
    };

    window.addEventListener("pointerdown", handleFirstInteraction, { once: true });
    window.addEventListener("keydown", handleFirstInteraction, { once: true });

    return () => {
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, []);

  const play = () => {
    ensurePlayback();
  };

  const pause = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.pause();
    setIsPlaying(false);
  };

  return (
    <JourneyAudioContext.Provider value={{ play, pause, isPlaying }}>
      <audio ref={audioRef} data-journey="true" preload="auto">
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>
    </JourneyAudioContext.Provider>
  );
}
