"use client";
import { useEffect, useRef, useState } from "react";
import { playSound } from "@/lib/sound";

/* The "missed it" recording, playable: press play, watch it run, tap the bar to skip ahead. Time runs fast so you can see the whole service go by. */

const LENGTH = 1 * 3600 + 12 * 60 + 6; // 1:12:06
const SPEED = 90; // seconds of service per real second

const fmt = (s: number) => {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
};

const chapters = [
  { at: 0, label: "Opening hymn" },
  { at: 14 * 60, label: "Thanksgiving dance" },
  { at: 31 * 60, label: "Sermon" },
  { at: 58 * 60, label: "Harvest auction" },
];

export function RecordingPlayer() {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    last.current = performance.now();
    const tick = (now: number) => {
      const dt = (now - last.current) / 1000;
      last.current = now;
      setT((v) => {
        const n = v + dt * SPEED;
        if (n >= LENGTH) {
          setPlaying(false);
          return LENGTH;
        }
        return n;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const chapter = [...chapters].reverse().find((c) => t >= c.at)!;
  const pct = (t / LENGTH) * 100;

  return (
    <div className="absolute inset-x-5 bottom-5 flex flex-col gap-2 rounded-[30px] bg-[rgb(26_22_14/0.74)] p-3 text-paper">
      <div className="flex items-center gap-3.5">
        <button
          type="button"
          aria-label={playing ? "Pause recording" : "Play recording"}
          onClick={() => {
            playSound("tap");
            if (t >= LENGTH) setT(0);
            setPlaying((p) => !p);
          }}
          className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-huddle-yellow text-ink transition-transform active:scale-95"
        >
          {playing ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5l12 7-12 7z" />
            </svg>
          )}
        </button>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[1.0625rem]">Harvest service · full recording</span>
          <span className="block truncate text-sm text-[#d8d4c8]" aria-live="polite">
            {playing || t > 0 ? chapter.label : "Unlocked for everyone who joined"}
          </span>
        </span>
        <span className="numeral pr-3 text-[0.9rem] !tracking-normal">{fmt(playing || t > 0 ? t : LENGTH)}</span>
      </div>
      <input
        type="range"
        min={0}
        max={LENGTH}
        value={Math.round(t)}
        onChange={(e) => setT(Number(e.target.value))}
        aria-label="Skip through the recording"
        className="recording-range mx-2 mb-1"
        style={{ "--pct": `${pct}%` } as React.CSSProperties}
      />
    </div>
  );
}
