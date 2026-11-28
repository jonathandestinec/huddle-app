"use client";
import { useEffect, useState } from "react";
import { playSound } from "@/lib/sound";
import { cx } from "../styles";
import { useInView, useReducedMotion } from "./useInView";

/* Seats fill up as people arrive. Save yours before it's full. */

const SEATS = 18;

export function SeatDemo() {
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const reduced = useReducedMotion();
  const [taken, setTaken] = useState(7);
  const [mineAt, setMineAt] = useState<number | null>(null);
  const mine = mineAt !== null;
  const filled = taken + (mine ? 1 : 0);
  const full = filled >= SEATS;
  const left = SEATS - filled;

  useEffect(() => {
    if (!inView || full) return;
    const t = setTimeout(() => setTaken((n) => n + 1), reduced ? 2600 : 1300 + Math.random() * 900);
    return () => clearTimeout(t);
  }, [inView, taken, full, reduced]);

  return (
    <div ref={ref} className="mx-auto w-full max-w-[420px] rounded-[32px] bg-surface p-7 shadow-object">
      <div role="img" aria-label={`${filled} of ${SEATS} seats taken`} className="grid grid-cols-6 gap-2">
        {Array.from({ length: SEATS }, (_, i) => {
          const isMine = i === mineAt;
          return (
            <span
              key={i}
              className={cx(
                "h-9 rounded-[10px] transition-[background-color,transform,box-shadow] duration-500 ease-[var(--ease-out)]",
                isMine ? "scale-105 bg-huddle-yellow shadow-[inset_0_0_0_2px_var(--color-ink)]" : i < filled ? "bg-ink" : "bg-mist",
              )}
            />
          );
        })}
      </div>
      <div className="mt-6 flex items-center justify-between gap-3">
        <p className="text-lg" aria-live="polite">
          {mine ? "Your seat is saved." : full ? "Full." : (
            <>
              <span className="numeral">{left}</span> <span className="text-slate">{left === 1 ? "seat" : "seats"} left</span>
            </>
          )}
        </p>
        {!mine && !full ? (
          <button
            type="button"
            onClick={() => {
              playSound("pop");
              setMineAt(taken);
            }}
            className="min-h-12 rounded-full bg-huddle-yellow px-6 font-medium transition-transform active:scale-95 [@media(hover:hover)]:hover:bg-huddle-yellow-deep"
          >
            Save my seat
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setTaken(5);
              setMineAt(null);
            }}
            className="min-h-12 rounded-full bg-mist px-6 font-medium [@media(hover:hover)]:hover:bg-[#e8e8e2]"
          >
            Again
          </button>
        )}
      </div>
    </div>
  );
}
