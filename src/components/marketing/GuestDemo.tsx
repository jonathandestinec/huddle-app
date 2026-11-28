"use client";
import { useEffect, useState } from "react";
import { playSound } from "@/lib/sound";
import { cx } from "../styles";
import { useInView, useReducedMotion } from "./useInView";

/*
 * "One Sunday, on a guest's phone", acted out.
 *  1. Seats fill up as people arrive; you can reserve yours before it's full.
 *  2. The host calls numbers; the track fills toward yours.
 *  3. When it reaches 47, the last card lights up: it's you.
 */

const SEATS = 12;
const MINE = 47;
const START = 41;
const object = "rounded-[28px] bg-surface p-[30px] shadow-object";

export function GuestDemo() {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const reduced = useReducedMotion();

  // ── Seats: others arrive over time; you reserve one. ──
  const [taken, setTaken] = useState(5);
  const [mineAt, setMineAt] = useState<number | null>(null);
  const mine = mineAt !== null;
  const full = taken + (mine ? 1 : 0) >= SEATS;
  useEffect(() => {
    if (!inView || full) return;
    const t = setTimeout(() => setTaken((n) => n + 1), reduced ? 2600 : 1500 + Math.random() * 900);
    return () => clearTimeout(t);
  }, [inView, taken, full, reduced]);
  const left = SEATS - taken - (mine ? 1 : 0);

  // ── Numbers: the host calls one about every 1.4s until it's yours. ──
  const [called, setCalled] = useState(START);
  const [paused, setPaused] = useState(false);
  const yourTurn = called >= MINE;
  useEffect(() => {
    if (!inView || yourTurn || paused) return;
    const t = setTimeout(() => setCalled((n) => n + 1), reduced ? 2200 : 1400);
    return () => clearTimeout(t);
  }, [inView, called, yourTurn, paused, reduced]);
  const progress = (called - START) / (MINE - START);

  return (
    <div ref={ref} className="grid gap-6 md:grid-cols-3">
      <article className={cx(object, "flex flex-col gap-5")}>
        <span className="eyebrow text-slate">08:10 · The link arrives</span>
        <h3 className="heading text-[1.75rem] tracking-[-0.03em]">Save a seat.</h3>
        <div role="img" aria-label={`${SEATS - left} of ${SEATS} seats taken${mine ? ", one is yours" : ""}`} className="grid grid-cols-6 gap-[7px]">
          {Array.from({ length: SEATS }, (_, i) => {
            const isMine = i === mineAt;
            const isTaken = !isMine && i < taken + (mine ? 1 : 0);
            return (
              <span
                key={i}
                className={cx(
                  "h-[30px] rounded-[9px] transition-[background-color,transform,box-shadow] duration-500 ease-[var(--ease-out)]",
                  isMine ? "scale-105 bg-huddle-yellow shadow-[inset_0_0_0_2px_var(--color-ink)]" : isTaken ? "bg-ink" : "bg-mist",
                )}
              />
            );
          })}
        </div>
        <div className="flex items-center justify-between gap-3">
          <p className="text-[0.95rem] text-slate" aria-live="polite">
            {mine ? (
              <>
                <span className="font-medium text-ink">Yours is reserved.</span> {left > 0 ? `${left} left.` : "Now it’s full."}
              </>
            ) : full ? (
              "This one’s full. The page says so, kindly."
            ) : (
              <>
                <span className="numeral text-ink">{left}</span> {left === 1 ? "seat" : "seats"} left
              </>
            )}
          </p>
          {!mine && !full && (
            <button
              type="button"
              onClick={() => {
                playSound("pop");
                setMineAt(taken);
              }}
              className="shrink-0 rounded-full bg-huddle-yellow px-4 py-2.5 text-sm font-medium transition-transform active:scale-95 [@media(hover:hover)]:hover:bg-huddle-yellow-deep"
            >
              Reserve mine
            </button>
          )}
          {full && (
            <button
              type="button"
              onClick={() => {
                setTaken(3);
                setMineAt(null);
              }}
              className="shrink-0 rounded-full bg-mist px-4 py-2.5 text-sm font-medium [@media(hover:hover)]:hover:bg-[#e8e8e2]"
            >
              Next Sunday
            </button>
          )}
        </div>
      </article>

      <article className={cx(object, "flex flex-col gap-5")}>
        <span className="eyebrow text-slate">10:55 · At the table</span>
        <h3 className="heading text-[1.75rem] tracking-[-0.03em]">Take a number.</h3>
        <div role="img" aria-label={`Your number is ${MINE}, now calling ${called}`} className="relative flex items-center rounded-full bg-night p-2">
          <span className="absolute inset-x-[52px] top-1/2 h-3 -translate-y-1/2 bg-[#8f918a]" />
          <span
            className="absolute left-[52px] top-1/2 h-3 -translate-y-1/2 bg-huddle-yellow transition-[width] duration-700 ease-[var(--ease-out)]"
            style={{ width: `calc((100% - 104px) * ${progress})` }}
          />
          <span key={called} className="numeral relative z-10 flex h-12 w-12 animate-[sheet-in_400ms_var(--ease-drawer)] items-center justify-center rounded-full bg-huddle-yellow text-[0.8rem]">
            {called}
          </span>
          <span className="flex-1" />
          <span
            className={cx(
              "numeral relative z-10 flex h-12 w-12 items-center justify-center rounded-full text-[0.8rem] transition-colors duration-500",
              yourTurn ? "bg-huddle-yellow" : "bg-[#8f918a]",
            )}
          >
            {MINE}
          </span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <p className="text-[0.95rem] text-slate" aria-live="polite">
            {yourTurn ? (
              <span className="font-medium text-ink">Your number was called.</span>
            ) : (
              <>
                Now calling <span className="numeral text-ink">{called}</span>. <span className="numeral text-ink">{MINE - called}</span> ahead of you.
              </>
            )}
          </p>
          <button
            type="button"
            onClick={() => {
              if (yourTurn) {
                setCalled(START);
                setPaused(false);
              } else setPaused((p) => !p);
            }}
            className="shrink-0 rounded-full bg-mist px-4 py-2.5 text-sm font-medium [@media(hover:hover)]:hover:bg-[#e8e8e2]"
          >
            {yourTurn ? "Again" : paused ? "Resume" : "Pause"}
          </button>
        </div>
      </article>

      <article
        aria-live="polite"
        className={cx(
          "relative flex flex-col gap-3.5 overflow-hidden rounded-[28px] p-[30px] transition-[background-color,box-shadow,transform] duration-700 ease-[var(--ease-out)]",
          yourTurn ? "bg-huddle-yellow" : "bg-surface shadow-object",
        )}
      >
        {yourTurn && !reduced && <span aria-hidden="true" className="turn-ring pointer-events-none absolute inset-0 rounded-[28px]" />}
        <span className={cx("eyebrow", !yourTurn && "text-slate")}>11:40 · Your turn</span>
        <span className={cx("numeral text-[6.875rem] leading-[0.85] tracking-[-0.04em] transition-colors duration-500", yourTurn ? "text-ink" : "text-line")}>{MINE}</span>
        <h3 className="heading text-[1.75rem] tracking-[-0.03em]">{yourTurn ? "It’s you. Head on up." : "Keep the page open."}</h3>
        {!yourTurn && <p className="text-[0.95rem] text-slate">It lights up the moment your number is called.</p>}
      </article>
    </div>
  );
}
