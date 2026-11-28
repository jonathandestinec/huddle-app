"use client";
import { useEffect, useState } from "react";
import { cx } from "../styles";
import { useInView, useReducedMotion } from "./useInView";

/* Your number is 47. The host calls numbers; when it reaches yours, the card lights up. */

const MINE = 47;
const START = 42;

export function NumberDemo() {
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const reduced = useReducedMotion();
  const [called, setCalled] = useState(START);
  const yourTurn = called >= MINE;

  useEffect(() => {
    if (!inView || yourTurn) return;
    const t = setTimeout(() => setCalled((n) => n + 1), reduced ? 2200 : 1300);
    return () => clearTimeout(t);
  }, [inView, called, yourTurn, reduced]);

  return (
    <div
      ref={ref}
      aria-live="polite"
      className={cx(
        "relative mx-auto flex w-full max-w-[420px] flex-col items-center rounded-[32px] p-9 text-center transition-colors duration-700 ease-[var(--ease-out)]",
        yourTurn ? "bg-huddle-yellow" : "bg-surface shadow-object",
      )}
    >
      {yourTurn && !reduced && <span aria-hidden="true" className="turn-ring pointer-events-none absolute inset-0 rounded-[32px]" />}
      <span className={cx("eyebrow", !yourTurn && "text-slate")}>Your number</span>
      <span className="numeral mt-3 text-[8rem] leading-[0.85] tracking-[-0.05em]">{MINE}</span>
      <p className="mt-6 text-lg">
        {yourTurn ? (
          <span className="heading text-2xl">It’s your turn.</span>
        ) : (
          <>
            <span className="text-slate">Now calling</span>{" "}
            <span key={called} className="numeral inline-block animate-[sheet-in_400ms_var(--ease-drawer)]">
              {called}
            </span>
          </>
        )}
      </p>
      {yourTurn && (
        <button type="button" onClick={() => setCalled(START)} className="mt-5 min-h-11 rounded-full bg-ink/10 px-5 text-sm font-medium [@media(hover:hover)]:hover:bg-ink/15">
          Again
        </button>
      )}
    </div>
  );
}
