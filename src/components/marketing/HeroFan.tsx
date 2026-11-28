"use client";
import { useState } from "react";
import { ChairIcon } from "../Icons";
import { cx } from "../styles";

/*
 * The hero's one visual: three things a guest sees, fanned out like cards on a table.
 * Point at the fan and it opens up; tap a card to bring it to the front.
 */

const cards = [
  { id: "seat", rest: "-rotate-[11deg] -translate-x-[62%] translate-y-6", open: "-rotate-[16deg] -translate-x-[82%] translate-y-10" },
  { id: "number", rest: "rotate-0 -translate-x-1/2", open: "rotate-0 -translate-x-1/2 -translate-y-3" },
  { id: "calling", rest: "rotate-[10deg] -translate-x-[38%] translate-y-6", open: "rotate-[15deg] -translate-x-[18%] translate-y-10" },
] as const;

type Id = (typeof cards)[number]["id"];

function Face({ id }: { id: Id }) {
  if (id === "seat")
    return (
      <div className="flex h-full flex-col justify-between rounded-[28px] bg-surface p-6 text-left shadow-lift ring-1 ring-ink/[0.05]">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-mist">
          <ChairIcon size={22} />
        </span>
        <div className="grid grid-cols-4 gap-1.5">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className={cx("h-6 rounded-[7px]", i < 5 ? "bg-ink" : i === 5 ? "bg-huddle-yellow shadow-[inset_0_0_0_2px_var(--color-ink)]" : "bg-mist")} />
          ))}
        </div>
        <p className="heading text-2xl">Seat saved</p>
      </div>
    );
  if (id === "number")
    return (
      <div className="flex h-full flex-col justify-between rounded-[28px] bg-huddle-yellow p-6 text-left shadow-lift">
        <span className="eyebrow">Your number</span>
        <span className="numeral text-[7rem] leading-[0.8] tracking-[-0.05em]">47</span>
        <p className="heading text-2xl">Keep this page open</p>
      </div>
    );
  return (
    <div className="flex h-full flex-col justify-between rounded-[28px] bg-ink p-6 text-left text-paper shadow-lift">
      <span className="flex items-center gap-2 text-sm text-night-text">
        <span className="h-2 w-2 rounded-full bg-huddle-yellow" /> Live
      </span>
      <span className="numeral text-[6rem] leading-[0.8] tracking-[-0.05em] text-huddle-yellow">41</span>
      <p className="heading text-2xl">Now calling</p>
    </div>
  );
}

const labels: Record<Id, string> = { seat: "Seat saved", number: "Your number, 47", calling: "Now calling 41" };

export function HeroFan() {
  const [front, setFront] = useState<Id>("number");
  const [open, setOpen] = useState(false);
  return (
    <div
      className="relative mx-auto h-[330px] w-full max-w-[640px] sm:h-[380px]"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={() => setOpen(false)}
    >
      {cards.map((c, i) => (
        <button
          key={c.id}
          type="button"
          aria-label={labels[c.id]}
          aria-pressed={front === c.id}
          onClick={() => setFront(c.id)}
          className={cx(
            "absolute left-1/2 top-0 h-[290px] w-[220px] origin-bottom transition-[translate,rotate,scale] duration-500 ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink/20 sm:h-[320px] sm:w-[240px]",
            "rounded-[28px]",
            open ? c.open : c.rest,
            front === c.id ? "z-30 scale-[1.04]" : i === 1 ? "z-20" : "z-10",
          )}
        >
          <Face id={c.id} />
        </button>
      ))}
    </div>
  );
}
