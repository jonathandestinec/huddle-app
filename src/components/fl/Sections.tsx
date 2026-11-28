"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { DoorScreen } from "../marketing/DoorScreen";
import { NumberDemo } from "../marketing/NumberDemo";
import { PriceDemo } from "../marketing/PriceDemo";
import { RecordingPlayer } from "../marketing/RecordingPlayer";
import { SeatDemo } from "../marketing/SeatDemo";
import { FramedLink } from "./FramedLink";
import { Reveal } from "./Reveal";

const wrap = "mx-auto w-full max-w-[1280px] px-4 sm:px-8";

/* ── How it works: the title stays pinned on the left while each step scrolls past on the right (reference M9). ── */

function Step({ n, title, line, children }: { n: string; title: string; line: string; children: ReactNode }) {
  return (
    <Reveal className="flex flex-col gap-6 border-t border-[var(--fl-line)] pt-8">
      <div className="flex items-baseline justify-between gap-6">
        <h3 className="fl-serif text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.05]">{title}</h3>
        <span className="text-[0.75rem] tabular-nums text-[var(--fl-muted)]">{n}</span>
      </div>
      <p className="-mt-2 max-w-[38ch] text-[0.98rem] leading-relaxed text-[var(--fl-muted)]">{line}</p>
      <div className="pt-2">{children}</div>
    </Reveal>
  );
}

export function HowItWorks() {
  return (
    <section id="how" className={`${wrap} scroll-mt-24 pt-28 sm:pt-40`}>
      <div className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <p className="text-[0.75rem] uppercase tracking-[0.14em] text-[var(--fl-muted)]">How it works</p>
            <h2 className="fl-serif mt-5 text-[clamp(2.4rem,4.4vw,3.8rem)] leading-[1.04]">
              Four things,
              <br />
              <span className="text-[var(--fl-muted)]">one link.</span>
            </h2>
            <ul className="mt-10 flex flex-col gap-3 text-[0.92rem]">
              {["No app to download", "No password", "Works on any phone"].map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--fl-accent)]" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <div className="flex flex-col gap-24">
          <Step n="01" title="Save a seat." line="Set how many seats you have. Guests save one from the link, and see how many are left.">
            <SeatDemo />
          </Step>
          <Step n="02" title="Take a number." line="Guests pick a number on their phone. It lights up when it’s their turn.">
            <NumberDemo />
          </Step>
          <Step n="03" title="Call the next person." line="Open Host Live on a laptop or projector. Tap once, and every phone updates.">
            <div className="mx-auto max-w-[520px]">
              <DoorScreen />
            </div>
          </Step>
          <Step n="04" title="Watch it later." line="Share the recording, notes or slides with anyone who missed it.">
            <div className="relative mx-auto h-[420px] max-w-[560px] overflow-hidden rounded-[10px]">
              <Image src="/fl/pews.jpg" alt="Rows of wooden pews in a church" fill sizes="560px" className="object-cover" />
              <RecordingPlayer />
            </div>
          </Step>
        </div>
      </div>
    </section>
  );
}

/* ── A full-bleed photo that settles as it scrolls in, with one quiet line on it. ── */

export function Statement() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.6], [1.18, 1]);
  const inset = useTransform(scrollYProgress, [0, 0.45], ["6%", "0%"]);
  return (
    <section className="pt-28 sm:pt-40">
      <motion.div ref={ref} style={{ marginInline: inset }} className="relative h-[86svh] min-h-[520px] overflow-hidden rounded-[10px]">
        <motion.div style={{ scale }} className="absolute inset-0">
          <Image src="/fl/tent.jpg" alt="The peak of a white event tent against the sky" fill sizes="100vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-12">
          <Reveal>
            <p className="fl-serif max-w-[18ch] text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.05] text-[#f3efe8]">Made for churches and community groups.</p>
          </Reveal>
        </div>
      </motion.div>
    </section>
  );
}

/* ── Pricing ── */

export function Pricing() {
  return (
    <section id="pricing" className={`${wrap} scroll-mt-24 pt-28 sm:pt-40`}>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <p className="text-[0.75rem] uppercase tracking-[0.14em] text-[var(--fl-muted)]">Pricing</p>
          <h2 className="fl-serif mt-5 text-[clamp(2.4rem,4.4vw,3.8rem)] leading-[1.04]">
            Free to start.
            <br />
            <span className="text-[var(--fl-muted)]">5% when you charge.</span>
          </h2>
          <p className="mt-6 max-w-[38ch] text-[0.98rem] leading-relaxed text-[var(--fl-muted)]">
            Money goes straight to your bank through Paystack. Free events stay free.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <PriceDemo />
        </Reveal>
      </div>
    </section>
  );
}

/* ── Footer curtain (reference 2): the page lifts away like a card and reveals this underneath. ── */

export function FooterCurtain() {
  const line = (
    <span className="flex shrink-0 items-center gap-[0.35em] pr-[0.35em]">
      Start an event
      <span className="relative inline-block h-[0.72em] w-[1.25em] overflow-hidden rounded-[0.12em] align-middle">
        <Image src="/fl/red.jpg" alt="" fill sizes="200px" className="object-cover" />
      </span>
    </span>
  );
  return (
    <footer className="fixed inset-x-0 bottom-0 z-0 flex h-[min(620px,88svh)] flex-col justify-between bg-[var(--footer)] pt-16">
      <div className={`${wrap} flex flex-wrap items-start justify-between gap-10`}>
        <div>
          <p className="fl-serif max-w-[16ch] text-[clamp(1.8rem,3vw,2.4rem)] leading-[1.1]">Ready when you are.</p>
          <FramedLink
            href="/login"
            className="mt-6 inline-flex h-10 items-center rounded-full bg-[var(--fl-pill-bg)] px-5 text-[0.88rem] font-medium text-[var(--fl-pill-fg)]"
          >
            Start an event
          </FramedLink>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-2 text-[0.88rem]">
          <a href="#how" className="text-[var(--fl-muted)] transition-colors hover:text-[var(--fl-fg)]">How it works</a>
          <a href="#pricing" className="text-[var(--fl-muted)] transition-colors hover:text-[var(--fl-fg)]">Pricing</a>
          <FramedLink href="/login" className="text-[var(--fl-muted)] transition-colors hover:text-[var(--fl-fg)]">Sign in</FramedLink>
          <Link href="/me" className="text-[var(--fl-muted)] transition-colors hover:text-[var(--fl-fg)]">Your events</Link>
        </nav>
      </div>
      <div>
        <FramedLink href="/login" aria-label="Start an event" className="fl-marquee-wrap block overflow-hidden">
          <span className="fl-marquee fl-serif flex w-max whitespace-nowrap text-[clamp(4.5rem,13vw,11rem)] leading-[1.1] tracking-[-0.03em]" style={{ ["--fl-marquee-dur" as string]: "26s" }}>
            {line}
            {line}
            {line}
            {line}
          </span>
        </FramedLink>
        <div className={`${wrap} flex flex-wrap justify-between gap-3 py-5 text-[0.72rem] text-[var(--fl-muted)]`}>
          <span>© 2026 Huddle</span>
          <span>
            Photos: Unsplash contributors; pews by Storye book,{" "}
            <a className="underline" href="https://commons.wikimedia.org/w/index.php?curid=51444893">
              CC BY-SA 4.0
            </a>
            , graded.
          </span>
        </div>
      </div>
    </footer>
  );
}
