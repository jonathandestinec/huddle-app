"use client";
import { useState } from "react";
import { cx } from "../styles";

/* Pick a price, see what you keep. Free stays free. */

const prices = [0, 1000, 2000, 5000];
const naira = (n: number) => `₦${n.toLocaleString("en-NG", { maximumFractionDigits: 2 })}`;

export function PriceDemo() {
  const [price, setPrice] = useState(0);
  const fee = Math.ceil(price * 5) / 100;
  return (
    <div className="mx-auto w-full max-w-[420px] rounded-[32px] bg-surface p-7 shadow-object">
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Ticket price">
        {prices.map((p) => (
          <button
            key={p}
            type="button"
            aria-pressed={price === p}
            onClick={() => setPrice(p)}
            className={cx(
              "numeral min-h-11 rounded-full px-4 text-sm !tracking-normal transition-colors",
              price === p ? "bg-ink text-paper" : "bg-mist [@media(hover:hover)]:hover:bg-ink/[0.08]",
            )}
          >
            {p === 0 ? "Free" : naira(p)}
          </button>
        ))}
      </div>
      <div className="mt-7 text-center" aria-live="polite">
        <p className="text-slate">You keep</p>
        <p key={price} className="numeral mt-1 animate-[fade-in_300ms_ease] text-[3.5rem] leading-none tracking-[-0.04em]">
          {price === 0 ? "Free" : naira(price - fee)}
        </p>
        <p className="mt-3 text-sm text-slate">{price === 0 ? "No fees on free events." : `Huddle takes 5% (${naira(fee)}), plus Paystack’s fee.`}</p>
      </div>
    </div>
  );
}
