"use client";
import Image from "next/image";
import { AnimatePresence, motion, useAnimate, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { FramedLink } from "./FramedLink";

/*
 * Hero, after reference 1.
 * Intro: a small photo appears in the centre of an empty screen and flicks through the set while it grows,
 * then drops into place at the bottom, where it becomes an endless strip of photos. The headline then
 * arrives line by line. Plays once per visit; reduced motion or a tap skips it.
 */

const PHOTOS = [
  { src: "/fl/red.jpg", alt: "Stacks of red chairs" },
  { src: "/fl/hymn.jpg", alt: "A hymn board with three numbers" },
  { src: "/fl/tent.jpg", alt: "The peak of a white event tent against the sky" },
  { src: "/fl/pews.jpg", alt: "Rows of wooden pews in a church" },
  { src: "/fl/tickets.jpg", alt: "A hand holding a strip of paper tickets" },
  { src: "/fl/blue.jpg", alt: "Stacked blue plastic chairs" },
  { src: "/fl/green.jpg", alt: "A single green chair on the ground" },
];

const ease = [0.76, 0, 0.24, 1] as const;
const SEEN = "huddle:intro-seen";

export function HeroIntro() {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<"intro" | "done">("intro");
  const [frame, setFrame] = useState(0);
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const strip = useRef<HTMLDivElement>(null);
  const skipped = useRef(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN) === "1";
    } catch {}
    if (reduced || seen) {
      const id = requestAnimationFrame(() => setPhase("done"));
      return () => cancelAnimationFrame(id);
    }
    const flick = setInterval(() => setFrame((n) => (n + 1) % PHOTOS.length), 150);
    let cancelled = false;
    (async () => {
      await animate(scope.current, { width: [40, 188], height: [52, 248], opacity: [0, 1] }, { duration: 1.5, ease: [0.65, 0, 0.35, 1] });
      clearInterval(flick);
      if (cancelled || skipped.current) return;
      setFrame(2);
      const target = strip.current?.getBoundingClientRect();
      const box = scope.current.getBoundingClientRect();
      if (target) {
        const cardW = Math.min(300, Math.max(220, window.innerWidth * 0.21));
        await animate(
          scope.current,
          { y: target.top + target.height / 2 - (box.top + box.height / 2), width: cardW, height: target.height, borderRadius: "6px 6px 0 0" },
          { duration: 0.85, ease },
        );
      }
      if (cancelled) return;
      try {
        sessionStorage.setItem(SEEN, "1");
      } catch {}
      setPhase("done");
    })();
    return () => {
      cancelled = true;
      clearInterval(flick);
    };
  }, [reduced, animate, scope]);

  const done = phase === "done";
  const line = (i: number) => ({
    initial: { opacity: 0, y: 18, filter: "blur(6px)" },
    animate: done ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined,
    transition: { delay: 0.12 + i * 0.09, duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className="relative flex h-[100svh] min-h-[640px] flex-col items-center overflow-hidden">
      <div className="flex flex-1 flex-col items-center justify-center px-4 pb-[clamp(200px,32vh,330px)] text-center">
        <h1 className="fl-serif text-[clamp(2.6rem,5.2vw,4.4rem)] leading-[1.04]">
          <motion.span className="block" {...line(0)}>
            Your whole event,
          </motion.span>
          <motion.span className="block" {...line(1)}>
            on one link.
          </motion.span>
        </h1>
        <motion.p className="mt-5 max-w-[34ch] text-[0.98rem] leading-relaxed text-[var(--fl-muted)]" {...line(2)}>
          Seats, numbers and recordings for churches and communities.
        </motion.p>
        <motion.div className="mt-8 flex items-center gap-5 text-[0.88rem]" {...line(3)}>
          <FramedLink href="/login" className="flex h-10 items-center rounded-full bg-[var(--fl-pill-bg)] px-5 font-medium text-[var(--fl-pill-fg)] transition-transform active:scale-[0.97]">
            Start an event
          </FramedLink>
          <a href="#how" className="group flex items-center gap-1.5">
            See how it works
            <span aria-hidden="true" className="text-[var(--fl-accent)] transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>
      </div>

      {/* The endless strip. */}
      <motion.div
        ref={strip}
        className="fl-marquee-wrap absolute inset-x-0 bottom-0 h-[clamp(200px,32vh,330px)] overflow-hidden"
        initial={{ opacity: 0 }}
        animate={done ? { opacity: 1 } : undefined}
        transition={{ duration: 0.6 }}
      >
        <div className="fl-marquee flex h-full w-max gap-2.5" style={{ ["--fl-marquee-dur" as string]: "70s" }}>
          {[...PHOTOS, ...PHOTOS].map((p, i) => (
            <div key={i} className="relative h-full w-[clamp(220px,21vw,300px)] shrink-0 overflow-hidden rounded-t-md">
              <Image src={p.src} alt={i < PHOTOS.length ? p.alt : ""} fill sizes="300px" className="object-cover" priority={i < 4} />
            </div>
          ))}
        </div>
      </motion.div>

      {/* The intro: one small photo, flicking, growing, then dropping into the strip. */}
      <AnimatePresence>
        {!done && (
          <motion.div
            key="intro"
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[var(--fl-bg)]"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => {
              skipped.current = true;
              setPhase("done");
            }}
            aria-hidden="true"
          >
            <div ref={scope} className="relative overflow-hidden rounded-[4px]" style={{ width: 40, height: 52, opacity: 0 }}>
              {PHOTOS.map((p, i) => (
                <Image key={p.src} src={p.src} alt="" fill sizes="300px" priority className="object-cover" style={{ opacity: i === frame ? 1 : 0 }} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
