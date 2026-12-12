"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { SongRow } from "@/lib/music";

type PlayerApi = {
  queue: SongRow[];
  index: number;
  playing: boolean;
  elapsed: number;
  current: SongRow | null;
  demo: boolean;
  playList: (songs: SongRow[], index: number) => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  seek: (ratio: number) => void;
};

const PlayerContext = createContext<PlayerApi | null>(null);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [queue, setQueue] = useState<SongRow[]>([]);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [demo, setDemo] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);
  const queueRef = useRef(queue);
  const indexRef = useRef(index);

  const current = queue[index] ?? null;

  useEffect(() => {
    queueRef.current = queue;
    indexRef.current = index;
  }, [queue, index]);

  const go = useCallback((dir: 1 | -1) => {
    const list = queueRef.current;
    if (!list.length) return;
    const nextIndex = (indexRef.current + dir + list.length) % list.length;
    indexRef.current = nextIndex;
    setIndex(nextIndex);
    setElapsed(0);
    setPlaying(true);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!current || !playing) {
      audio?.pause();
      return;
    }

    let stopped = false;
    let timer = 0;

    const startSim = () => {
      if (stopped) return;
      setDemo(true);
      timer = window.setInterval(() => {
        setElapsed((value) => value + 1);
      }, 1000);
    };

    if (!current.file || !audio) {
      startSim();
      return () => {
        stopped = true;
        window.clearInterval(timer);
      };
    }

    setDemo(false);
    audio.src = current.file;
    void audio.play().catch(() => startSim());

    return () => {
      stopped = true;
      window.clearInterval(timer);
      audio.pause();
    };
  }, [current, playing]);

  useEffect(() => {
    if (!current || !playing || !demo) return;
    if (elapsed < current.duration) return;
    go(1);
  }, [elapsed, current, playing, demo, go]);

  const playList = useCallback((songs: SongRow[], start: number) => {
    if (!songs.length) return;
    queueRef.current = songs;
    indexRef.current = start;
    setQueue(songs);
    setIndex(start);
    setElapsed(0);
    setPlaying(true);
  }, []);

  const toggle = useCallback(() => {
    if (!queueRef.current.length) return;
    setPlaying((value) => !value);
  }, []);

  const seek = useCallback(
    (ratio: number) => {
      if (!current) return;
      const time = Math.floor(
        Math.min(1, Math.max(0, ratio)) * current.duration,
      );
      setElapsed(time);
      const audio = audioRef.current;
      if (audio && current.file && !demo) audio.currentTime = time;
    },
    [current, demo],
  );

  const api: PlayerApi = {
    queue,
    index,
    playing,
    elapsed,
    current,
    demo,
    playList,
    toggle,
    next: () => go(1),
    prev: () => go(-1),
    seek,
  };

  return (
    <PlayerContext.Provider value={api}>
      {children}
      <audio
        ref={audioRef}
        hidden
        onTimeUpdate={(event) => {
          if (demo) return;
          setElapsed(Math.floor(event.currentTarget.currentTime));
        }}
        onEnded={() => go(1)}
        onError={() => setDemo(true)}
      />
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer phải nằm trong PlayerProvider");
  return ctx;
}
