"use client";
import { useState } from "react";
import { cx } from "../styles";

/* The receipt, as a calculator: pick what you're charging for and the price; the 5% and your share update live. */

const days = [
  { day: "SAT", tone: "bg-huddle-yellow", item: "Number 47" },
  { day: "SUN", tone: "bg-huddle-lilac", item: "Recording access" },
  { day: "MON", tone: "bg-huddle-pink", item: "Slides and notes" },
] as const;
const prices = [0, 500, 1000, 2000, 5000];
const naira = (n: number) => `₦${n.toLocaleString("en-NG", { maximumFractionDigits: 2 })}`;

export function Receipt() {
  const [day, setDay] = useState(1);
  const [price, setPrice] = useState(2000);
  const fee = Math.ceil(price * 5) / 100; // 5%, rounded up to the kobo
  const tab = "eyebrow absolute -right-3 rounded-[6px_999px_999px_6px] py-[9px] pl-3.5 pr-[18px] !tracking-normal transition-[right,padding] duration-300 ease-[var(--ease-out)]";

  return (
    <article className="relative order-2 flex max-w-[520px] flex-col gap-[22px] rounded-[32px] bg-surface px-7 py-10 shadow-object sm:px-10 sm:py-11 md:order-1">
      <div role="tablist" aria-label="Event day">
        {days.map((d, i) => (
          <button
            key={d.day}
            type="button"
            role="tab"
            aria-selected={day === i}
            onClick={() => setDay(i)}
            className={cx(tab, d.tone, day === i ? "!-right-5 !pr-[26px]" : "opacity-80 hover:opacity-100")}
            style={{ top: 48 + i * 56 }}
          >
            {d.day}
          </button>
        ))}
      </div>
      <span className="eyebrow text-slate">Example receipt</span>
      <h3 className="heading pr-[70px] text-[2.125rem] leading-[1.05] tracking-[-0.03em]">Paid on the link, straight to the host.</h3>
      <fieldset className="flex flex-wrap gap-2 pr-[54px]">
        <legend className="sr-only">Price</legend>
        {prices.map((p) => (
          <button
            key={p}
            type="button"
            aria-pressed={price === p}
            onClick={() => setPrice(p)}
            className={cx(
              "numeral rounded-full px-3 py-1.5 text-[0.8rem] !tracking-normal transition-colors",
              price === p ? "bg-ink text-paper" : "bg-mist text-ink [@media(hover:hover)]:hover:bg-[#e8e8e2]",
            )}
          >
            {p === 0 ? "Free" : naira(p)}
          </button>
        ))}
      </fieldset>
      <dl className="numeral flex flex-col gap-2.5 border-t border-dashed border-[#d9d9d3] pt-[18px] text-[0.9rem] !tracking-normal" aria-live="polite">
        <div className="flex justify-between gap-4">
          <dt key={day} className="animate-[fade-in_300ms_ease]">
            {days[day].item}
          </dt>
          <dd>{price === 0 ? "Free" : naira(price)}</dd>
        </div>
        <div className="flex justify-between text-slate">
          <dt>Huddle fee · 5%</dt>
          <dd>{price === 0 ? "₦0" : `−${naira(fee)}`}</dd>
        </div>
        <div className="flex justify-between border-t border-line pt-2.5">
          <dt>To the host, before Paystack’s fee</dt>
          <dd className="font-medium">{naira(price - fee)}</dd>
        </div>
      </dl>
      <p className="-mt-2 text-sm text-slate">
        {price === 0 ? "Free events stay free. No fee, no bank account needed." : "Paystack’s processing fee also comes out of the host’s share."}
      </p>
    </article>
  );
}
