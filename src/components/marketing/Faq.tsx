"use client";
import { useState } from "react";
import { cx } from "../styles";

/* Questions asked at the door: tap one to open it. One open at a time. */

export function Faq({ items }: { items: [string, string][] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="flex flex-col border-b border-line">
      {items.map(([q, a], i) => {
        const on = open === i;
        return (
          <div key={q} className="border-t border-line">
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left text-xl font-medium focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink/15"
              >
                {q}
                <span
                  aria-hidden="true"
                  className={cx(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-[transform,background-color] duration-300 ease-[var(--ease-out)]",
                    on ? "rotate-45 bg-huddle-yellow" : "bg-mist",
                  )}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                    <path d="M7 1v12M1 7h12" />
                  </svg>
                </span>
              </button>
            </h3>
            <div id={`faq-${i}`} className={cx("grid transition-[grid-template-rows] duration-300 ease-[var(--ease-out)]", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <p className="overflow-hidden text-base leading-relaxed text-slate">
                <span className="block pb-6 pr-14">{a}</span>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
