"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { playSound } from "@/lib/sound";
import { cx } from "../styles";
import { useReducedMotion } from "./useInView";

/*
 * The hero's scattered pills, as objects you can hold.
 * At rest they bob gently where the design placed them. Pick one up and it follows your finger;
 * let go and it's thrown: gravity, a bounce off the floor and walls, a spin that settles.
 * It stays wherever it lands. Double-click (or the "Tidy up" button) sends everything home.
 */

type Tone = "yellow" | "coral" | "pink" | "sky" | "lilac" | "white";
type PillDef = { label: string; tone: Tone; left: string; bottom: number; rotate?: number; m?: [string, number] };

const toneClass: Record<Tone, string> = {
  yellow: "bg-huddle-yellow",
  coral: "bg-huddle-coral",
  pink: "bg-huddle-pink",
  sky: "bg-huddle-sky",
  lilac: "bg-huddle-lilac",
  white: "bg-surface ring-1 ring-line",
};

/** `m` is the phone position [left, bottom]; pills without one only show from the sm breakpoint. */
export const HERO_PILLS: PillDef[] = [
  { label: "Seat reserved", tone: "yellow", left: "-2%", bottom: 56, m: ["-6%", 34] },
  { label: "You’re number 47", tone: "coral", left: "17%", bottom: 84, rotate: -14, m: ["30%", 96] },
  { label: "Family WhatsApp", tone: "white", left: "15%", bottom: 10 },
  { label: "Missed it? Watch tonight", tone: "pink", left: "33%", bottom: 30 },
  { label: "One link", tone: "sky", left: "56%", bottom: 70, m: ["50%", 22] },
  { label: "Pay on your phone", tone: "lilac", left: "54%", bottom: 8, rotate: 4 },
  { label: "No password", tone: "white", left: "74%", bottom: 44 },
  { label: "It’s you", tone: "yellow", left: "87%", bottom: 92, rotate: 12, m: ["80%", 70] },
];

type Body = { x: number; y: number; vx: number; vy: number; a: number; va: number; held: boolean; live: boolean; home: number };

const GRAVITY = 2600; // px/s²
const BOUNCE = 0.42;
const FRICTION = 0.86;

export function HeroPills() {
  const box = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLSpanElement | null)[]>([]);
  const bodies = useRef<Body[]>(HERO_PILLS.map((p) => ({ x: 0, y: 0, vx: 0, vy: 0, a: p.rotate ?? 0, va: 0, held: false, live: false, home: p.rotate ?? 0 })));
  const raf = useRef(0);
  const reduced = useReducedMotion();
  const [moved, setMoved] = useState(false);

  const paint = (i: number) => {
    const el = els.current[i];
    const b = bodies.current[i];
    if (el) el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0) rotate(${b.a}deg)`;
  };

  // Limits for pill i, as offsets from its resting place: stay inside the hero, never below the floor.
  const limits = (i: number) => {
    const el = els.current[i];
    const c = box.current;
    if (!el || !c) return { minX: -Infinity, maxX: Infinity, maxY: 0, minY: -Infinity };
    const wrap = el.parentElement as HTMLElement;
    const cw = c.clientWidth;
    const left = wrap.offsetLeft;
    const bottom = c.clientHeight - (wrap.offsetTop + wrap.offsetHeight);
    return { minX: -left - el.offsetWidth * 0.3, maxX: cw - left - el.offsetWidth * 0.7, maxY: bottom, minY: -(c.parentElement?.clientHeight ?? 800) + 140 };
  };

  const step = (last: number) => (now: number) => {
    const dt = Math.min(0.032, (now - last) / 1000);
    let active = false;
    bodies.current.forEach((b, i) => {
      if (!b.live || b.held) return;
      const L = limits(i);
      b.vy += GRAVITY * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.a += b.va * dt;
      if (b.y > L.maxY) {
        b.y = L.maxY;
        b.vy = -b.vy * BOUNCE;
        b.vx *= FRICTION;
        b.va *= 0.6;
        if (Math.abs(b.vy) < 60) b.vy = 0;
      }
      if (b.x < L.minX) {
        b.x = L.minX;
        b.vx = -b.vx * BOUNCE;
      } else if (b.x > L.maxX) {
        b.x = L.maxX;
        b.vx = -b.vx * BOUNCE;
      }
      const onFloor = b.y >= L.maxY - 0.5 && b.vy === 0;
      if (onFloor) {
        b.vx *= 0.9;
        // Settle flat-ish, the way a pill lies on a table.
        const target = Math.round(b.a / 180) * 180 + (b.home % 15);
        b.a += (target - b.a) * 0.12;
        b.va *= 0.8;
      }
      if (Math.abs(b.vx) > 4 || Math.abs(b.vy) > 4 || !onFloor || Math.abs(b.va) > 4) active = true;
      paint(i);
    });
    raf.current = active ? requestAnimationFrame(step(now)) : 0;
  };

  const kick = () => {
    if (!raf.current) raf.current = requestAnimationFrame((t) => step(t - 16)(t));
  };

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const onDown = (i: number) => (e: React.PointerEvent<HTMLSpanElement>) => {
    const b = bodies.current[i];
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    b.held = true;
    b.live = true;
    b.vx = b.vy = 0;
    el.dataset.held = "true";
    setMoved(true);
    let px = e.clientX;
    let py = e.clientY;
    let pt = performance.now();
    const ox = e.clientX - b.x;
    const oy = e.clientY - b.y;
    const move = (ev: PointerEvent) => {
      const now = performance.now();
      const dt = Math.max(1, now - pt) / 1000;
      const L = limits(i);
      b.x = Math.min(L.maxX, Math.max(L.minX, ev.clientX - ox));
      b.y = Math.min(L.maxY, Math.max(L.minY, ev.clientY - oy));
      b.vx = b.vx * 0.5 + ((ev.clientX - px) / dt) * 0.5;
      b.vy = b.vy * 0.5 + ((ev.clientY - py) / dt) * 0.5;
      b.a += (b.vx / 2400 - (b.a - b.home) * 0.02) * 6;
      px = ev.clientX;
      py = ev.clientY;
      pt = now;
      paint(i);
    };
    const up = () => {
      b.held = false;
      delete el.dataset.held;
      if (reduced) {
        b.vx = b.vy = 0;
      } else {
        b.vx = Math.max(-2600, Math.min(2600, b.vx));
        b.vy = Math.max(-2600, Math.min(2600, b.vy));
        b.va = b.vx / 6;
      }
      playSound("pop");
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      kick();
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  };

  const tidy = () => {
    bodies.current.forEach((b, i) => {
      Object.assign(b, { x: 0, y: 0, vx: 0, vy: 0, a: b.home, va: 0, live: false });
      const el = els.current[i];
      if (el) {
        el.style.transition = "transform 600ms var(--ease-out)";
        paint(i);
        setTimeout(() => (el.style.transition = ""), 620);
      }
    });
    setMoved(false);
  };

  return (
    <>
      <div ref={box} className="pill-drop absolute inset-x-0 bottom-0 h-[170px] text-left" onDoubleClick={tidy}>
        {HERO_PILLS.map((p, i) => (
          <span
            key={p.label}
            aria-hidden="true"
            className={cx("absolute bottom-[var(--mb)] left-[var(--ml)] sm:bottom-[var(--b)] sm:left-[var(--l)]", !p.m && "hidden sm:block")}
            style={{ "--l": p.left, "--b": `${p.bottom}px`, "--ml": p.m?.[0] ?? p.left, "--mb": `${p.m?.[1] ?? p.bottom}px`, "--i": i } as CSSProperties}
          >
            <span className={cx(!reduced && !moved && "pill-float block")} style={{ "--float-delay": `${(i % 4) * -0.9}s`, "--float-dur": `${4.2 + (i % 3) * 0.8}s` } as CSSProperties}>
              <span
                ref={(el) => {
                  els.current[i] = el;
                }}
                onPointerDown={onDown(i)}
                style={{ transform: p.rotate ? `rotate(${p.rotate}deg)` : undefined, touchAction: "none" }}
                className={cx(
                  "eyebrow inline-flex cursor-grab select-none items-center whitespace-nowrap rounded-full px-[1.15em] py-[0.7em] !text-[0.8rem] !tracking-[0.05em] text-ink will-change-transform sm:!text-[0.88rem]",
                  "transition-[box-shadow,scale] duration-200 ease-[var(--ease-out)] [@media(hover:hover)]:hover:shadow-object data-[held]:scale-[1.06] data-[held]:cursor-grabbing data-[held]:shadow-lift",
                  toneClass[p.tone],
                )}
              >
                {p.label}
              </span>
            </span>
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={tidy}
        className={cx(
          "absolute bottom-[-44px] left-1/2 -translate-x-1/2 rounded-full px-3 py-1.5 text-xs text-slate transition-opacity duration-300 hover:text-ink focus-visible:opacity-100",
          moved ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        Tidy up the table
      </button>
    </>
  );
}
