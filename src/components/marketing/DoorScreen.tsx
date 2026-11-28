"use client";
import { useState } from "react";
import { playSound } from "@/lib/sound";

/* Host Live, the door screen: tap once, the next number goes up and the queue moves along. */

const FIRST = 41;
const PICKED = 59;

export function DoorScreen() {
  const [called, setCalled] = useState(FIRST);
  const waiting = PICKED - called;
  const next = Array.from({ length: Math.min(3, waiting) }, (_, i) => called + 1 + i);

  return (
    <div className="flex flex-col gap-6 rounded-[28px] bg-night p-8">
      <div className="flex justify-between text-sm text-night-text">
        <span>Harvest service</span>
        <span className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-huddle-yellow opacity-60 motion-reduce:hidden" />
            <span className="relative h-2 w-2 rounded-full bg-huddle-yellow" />
          </span>
          Live
        </span>
      </div>
      <div className="flex items-baseline gap-[18px]" aria-live="polite">
        <span
          key={called}
          className="numeral animate-[sheet-in_350ms_var(--ease-drawer)] text-[clamp(5.5rem,10vw,8.75rem)] leading-[0.85] tracking-[-0.04em] text-huddle-yellow"
        >
          {called}
        </span>
        <span className="text-[1.375rem]">Now calling</span>
      </div>
      <div className="numeral flex flex-wrap gap-2 text-[0.8rem] !tracking-normal">
        {next.map((n, i) => (
          <span key={n} className="animate-[fade-in_300ms_ease] rounded-full bg-night-raised px-3.5 py-[9px]">
            {i === 0 ? `NEXT ${n}` : n}
          </span>
        ))}
        <span className="rounded-full bg-night-raised px-3.5 py-[9px]">{waiting} WAITING</span>
      </div>
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          disabled={waiting === 0}
          onClick={() => {
            playSound("ding");
            setCalled((n) => n + 1);
          }}
          className="min-h-12 flex-1 rounded-full bg-huddle-yellow px-5 font-medium text-ink transition-transform active:scale-[0.97] disabled:opacity-40 [@media(hover:hover)]:hover:bg-huddle-yellow-deep"
        >
          {waiting === 0 ? "Everyone’s been called" : "Call next number"}
        </button>
        {called !== FIRST && (
          <button
            type="button"
            onClick={() => setCalled((n) => (waiting === 0 ? FIRST : n - 1))}
            className="min-h-12 rounded-full bg-night-raised px-5 font-medium text-paper [@media(hover:hover)]:hover:bg-[#35363a]"
          >
            {waiting === 0 ? "Start over" : "Undo"}
          </button>
        )}
      </div>
    </div>
  );
}
