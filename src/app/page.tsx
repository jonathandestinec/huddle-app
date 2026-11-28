import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CardIcon, ChairIcon, LockIcon } from "@/components/Icons";
import { Mark, MarkTile } from "@/components/Mark";
import { DoorScreen } from "@/components/marketing/DoorScreen";
import { HeroFan } from "@/components/marketing/HeroFan";
import { NumberDemo } from "@/components/marketing/NumberDemo";
import { PriceDemo } from "@/components/marketing/PriceDemo";
import { RecordingPlayer } from "@/components/marketing/RecordingPlayer";
import { SeatDemo } from "@/components/marketing/SeatDemo";
import { buttonClass, cx } from "@/components/styles";

/*
 * Homepage. One idea per screen: a short headline, one plain line, and an object that shows it.
 * Written so anyone can follow it at a glance.
 */

const wrap = "mx-auto w-full max-w-[1200px] px-4 sm:px-8";

function Nav() {
  return (
    <header className={cx(wrap, "flex items-center justify-between pt-6")}>
      <Link href="/" aria-label="Huddle home" className="rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink/15">
        <MarkTile size={44} />
      </Link>
      <div className="flex items-center gap-1.5">
        <Link href="/login" className={cx(buttonClass("ghost"), "!min-h-11 !px-4 text-sm")}>
          Sign in
        </Link>
        <Link href="/login" className={cx(buttonClass("dark"), "!min-h-11 !px-5 text-sm")}>
          Start an event
        </Link>
      </div>
    </header>
  );
}

function InlinePhoto({ src, alt, width }: { src: string; alt: string; width: string }) {
  return (
    <span className="relative inline-block h-[0.74em] overflow-hidden rounded-[0.18em] align-[-0.04em]" style={{ width }}>
      <Image src={src} alt={alt} fill priority sizes="160px" className="object-cover" />
    </span>
  );
}

function Hero() {
  return (
    <section className={cx(wrap, "pb-10 pt-20 text-center sm:pt-28")}>
      <div className="hero-enter flex flex-col items-center">
        <span className="rounded-full bg-mist px-4 py-1.5 text-sm text-slate">For churches and communities</span>
        <h1 className="heading mt-6 max-w-[14ch] text-[clamp(2.75rem,7vw,5.5rem)] leading-[1.02] tracking-[-0.045em]">
          Your event <InlinePhoto src="/brand/chairs.jpg" alt="Rows of red chairs" width="1.5em" /> on one link.
        </h1>
        <p className="mt-6 max-w-[30ch] text-lg text-slate sm:text-xl">Guests save a seat and take a number from their phone.</p>
        <Link href="/login" className={cx(buttonClass("primary", "lg"), "mt-8")}>
          Start an event
        </Link>
        <p className="mt-3 text-sm text-slate">Free to set up</p>
      </div>
      <div className="mt-16">
        <HeroFan />
      </div>
    </section>
  );
}

function Facts() {
  const facts: [ReactNode, string][] = [
    [<CardIcon key="a" size={22} />, "No app to download"],
    [<LockIcon key="b" size={22} />, "No password"],
    [<ChairIcon key="c" size={22} />, "Works on any phone"],
  ];
  return (
    <section className={cx(wrap, "pt-16")}>
      <ul className="mx-auto flex w-fit flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-10">
        {facts.map(([icon, label]) => (
          <li key={label} className="flex items-center gap-3 text-lg">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-surface ring-1 ring-line">{icon}</span>
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** One idea: a short headline, one line, and the thing itself. */
function Idea({ id, title, line, children }: { id?: string; title: string; line: string; children: ReactNode }) {
  return (
    <section id={id} className={cx(wrap, "scroll-mt-6 pt-32 text-center sm:pt-40")}>
      <h2 className="heading text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[1.02] tracking-[-0.045em]">{title}</h2>
      <p className="mx-auto mt-4 max-w-[34ch] text-lg text-slate">{line}</p>
      <div className="mt-12">{children}</div>
    </section>
  );
}

function Start() {
  return (
    <section className={cx(wrap, "pt-32 text-center sm:pt-40")}>
      <div className="flex flex-col items-center rounded-[40px] bg-surface px-6 py-16 shadow-object sm:py-24">
        <MarkTile size={64} tone="yellow" />
        <h2 className="heading mt-8 text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[1.02] tracking-[-0.045em]">Ready when you are.</h2>
        <Link href="/login" className={cx(buttonClass("primary", "lg"), "mt-8")}>
          Start an event
        </Link>
        <p className="mt-3 text-sm text-slate">Free to set up</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className={cx(wrap, "flex flex-col gap-8 pb-10 pt-24")}>
      <div className="flex items-center gap-[clamp(10px,1.6vw,24px)]" aria-label="Huddle" role="img">
        <Mark className="h-auto w-[16%] min-w-14" />
        <span aria-hidden="true" className="text-[clamp(4.5rem,18vw,16rem)] font-medium leading-[0.8] tracking-[-0.06em]">
          huddle
        </span>
      </div>
      <div className="flex flex-wrap justify-between gap-4 text-sm text-slate">
        <Link href="/login" className="hover:text-ink">
          Sign in
        </Link>
        <span>© 2026 Huddle</span>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="overflow-x-clip">
      <Nav />
      <main>
        <Hero />
        <Facts />
        <Idea title="Save a seat." line="Set how many seats you have. Guests save one from the link.">
          <SeatDemo />
        </Idea>
        <Idea title="Take a number." line="Their phone lights up when it’s their turn.">
          <NumberDemo />
        </Idea>
        <Idea id="hosts" title="Call the next person." line="Tap once on your laptop. Every phone updates.">
          <div className="mx-auto max-w-[520px] text-left text-paper">
            <DoorScreen />
          </div>
        </Idea>
        <Idea title="Watch it later." line="Share the recording with anyone who missed it.">
          <div className="relative mx-auto h-[440px] max-w-[520px] overflow-hidden rounded-[32px] text-left">
            <Image src="/brand/portrait.jpg" alt="A smiling woman in a gold head wrap" fill sizes="520px" className="object-cover object-[50%_30%]" />
            <RecordingPlayer />
          </div>
        </Idea>
        <Idea title="Free to start." line="Charge if you want to. The money goes straight to your bank.">
          <PriceDemo />
        </Idea>
        <Start />
      </main>
      <Footer />
    </div>
  );
}
