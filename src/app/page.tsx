import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { CanopyIcon, NoteIcon, PlayIcon, StubIcon } from "@/components/Icons";
import { DoorScreen } from "@/components/marketing/DoorScreen";
import { Faq } from "@/components/marketing/Faq";
import { GuestDemo } from "@/components/marketing/GuestDemo";
import { HeroPills } from "@/components/marketing/HeroPills";
import { Receipt } from "@/components/marketing/Receipt";
import { RecordingPlayer } from "@/components/marketing/RecordingPlayer";
import { Mark, MarkTile } from "@/components/Mark";
import { buttonClass, cx } from "@/components/styles";

/*
 * Homepage, built to the "Huddle v4: playful objects" canvas (Homepage artboard).
 * Copy follows the design's voice, corrected to what the product does today:
 * seats are capacity-based (no seat map), the fee is 5%, payments are in naira.
 */

const wrap = "mx-auto w-full max-w-[1440px] px-4 sm:px-[clamp(16px,5.6vw,80px)]";
const h2 = "heading text-[clamp(2.35rem,4.4vw,4rem)] leading-[1.04] tracking-[-0.04em]";
const lede = "text-[1.0625rem] leading-relaxed text-slate";

function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx("eyebrow text-slate", className)}>{children}</p>;
}

/** A pill-shaped object. Pastels live here and nowhere else. */
function Pill({
  tone = "white",
  className,
  style,
  children,
}: {
  tone?: "yellow" | "coral" | "pink" | "sky" | "lilac" | "white";
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <span
      style={style}
      className={cx(
        "eyebrow inline-flex items-center whitespace-nowrap rounded-full px-[1.15em] py-[0.7em] !text-[0.8rem] !tracking-[0.05em] text-ink sm:!text-[0.88rem]",
        tone === "yellow" && "bg-huddle-yellow",
        tone === "coral" && "bg-huddle-coral",
        tone === "pink" && "bg-huddle-pink",
        tone === "sky" && "bg-huddle-sky",
        tone === "lilac" && "bg-huddle-lilac",
        tone === "white" && "bg-surface ring-1 ring-line",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** A photo set into a line of type, like a word. */
function InlinePhoto({ src, alt, width, position }: { src: string; alt: string; width: string; position?: string }) {
  return (
    <span className="relative inline-block h-[0.74em] overflow-hidden rounded-[0.16em] align-[-0.02em]" style={{ width }}>
      <Image src={src} alt={alt} fill priority sizes="(min-width: 1024px) 140px, 90px" className="object-cover" style={{ objectPosition: position }} />
    </span>
  );
}

function Nav() {
  const link =
    "flex min-h-[38px] items-center gap-2 rounded-full px-4 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink/15 [@media(hover:hover)]:hover:bg-mist";
  return (
    <header className={cx(wrap, "pt-6")}>
      <nav aria-label="Main" className="flex items-center justify-between gap-2.5 md:justify-center">
        <Link href="/" aria-label="Huddle home" className="rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink/15">
          <MarkTile size={44} />
        </Link>
        <div className="hidden gap-1 rounded-full bg-surface p-[5px] ring-1 ring-line md:flex">
          <a href="#hosts" className={link}>
            <CanopyIcon /> For hosts
          </a>
          <a href="#guests" className={link}>
            <StubIcon /> For guests
          </a>
          <a href="#missed" className={link}>
            <PlayIcon /> Recordings
          </a>
          <a href="#pricing" className={link}>
            <NoteIcon /> Pricing
          </a>
        </div>
        <div className="flex items-center gap-1.5">
          <Link href="/login" className={cx(buttonClass("ghost"), "!min-h-11 !px-4 text-sm")}>
            Sign in
          </Link>
          <Link href="/login" className={cx(buttonClass("primary"), "!min-h-11 !px-5 text-sm")}>
            Start an event
          </Link>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className={cx(wrap, "relative pb-[200px] pt-24 text-center sm:pb-[240px] sm:pt-[150px]")}>
      <div className="hero-enter">
        <p className="mb-[22px] flex items-center justify-center gap-2 text-sm text-slate">
          <span className="h-2 w-2 rounded-full bg-huddle-yellow-deep shadow-[0_0_0_3px_var(--color-huddle-yellow-soft)]" />
          Free to set up. 5% only when you charge.
        </p>
        <h1 className="heading text-[clamp(2.4rem,5.4vw,4.875rem)] leading-[1.08] tracking-[-0.04em]">
          Save a seat <InlinePhoto src="/brand/chairs.jpg" alt="Stacks of red plastic chairs" width="1.7em" />, take a number
          <br className="hidden sm:block" /> and enjoy the day{" "}
          <InlinePhoto src="/brand/friends.jpg" alt="Three friends dressed up for an event" width="2.3em" position="50% 35%" />.
        </h1>
        <p className={cx(lede, "mx-auto mt-7 max-w-[36rem]")}>
          Seats, numbers and recordings for <span className="font-medium text-ink">churches</span> and{" "}
          <span className="font-medium text-ink">community events</span>. Share one link. No app to download, no password to remember.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          <Link href="/login" className={buttonClass("dark")}>
            Start an event
          </Link>
          <a href="#guests" className={buttonClass("secondary")}>
            See a guest’s phone
          </a>
        </div>
      </div>
      <HeroPills />
    </section>
  );
}

function Idea() {
  const who = (s: string) => <span className="font-medium text-ink">{s}</span>;
  return (
    <section className={cx(wrap, "grid items-end gap-12 pt-28 md:grid-cols-2 md:gap-24 md:pt-[140px]")}>
      <div className="flex flex-col gap-[26px]">
        <Eyebrow>01 · The idea</Eyebrow>
        <h2 className={h2}>
          Your event already runs a certain way.
          <br />
          <span className="text-faint">Huddle puts it online.</span>
        </h2>
      </div>
      <div className="grid gap-7 text-base leading-relaxed text-slate sm:grid-cols-2">
        <p>
          {who("Reserving seats")}, {who("handing out numbers")}, {who("calling people up")}, {who("sharing the recording")} afterwards. You already do
          all of it.
        </p>
        <p>Huddle turns each step into something guests can do from one link on their phone, and gives you one screen to run it from.</p>
      </div>
    </section>
  );
}


function Guests() {
  return (
    <section id="guests" className={cx(wrap, "flex scroll-mt-6 flex-col gap-14 pt-28 md:pt-[140px]")}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className={h2}>
          One event,
          <br />
          from a guest’s phone.
        </h2>
        <Eyebrow>02 · For guests</Eyebrow>
      </div>
      <GuestDemo />
    </section>
  );
}

function Seats() {
  return (
    <section className={cx(wrap, "grid items-center gap-12 pt-28 md:grid-cols-2 md:gap-24 md:pt-[140px]")}>
      <div className="relative h-[420px] overflow-hidden rounded-[32px] md:h-[560px]">
        <Image
          src="/brand/friends.jpg"
          alt="Three friends dressed up for an event"
          fill
          sizes="(min-width: 768px) 45vw, 100vw"
          className="object-cover object-[50%_30%]"
        />
        <Pill className="absolute bottom-5 left-5 !ring-0">38 seats left</Pill>
      </div>
      <div className="flex flex-col gap-[26px]">
        <Eyebrow>03 · Seats</Eyebrow>
        <h2 className={h2}>
          Set your capacity.
          <br />
          <span className="text-faint">We’ll count the seats.</span>
        </h2>
        <p className={cx(lede, "max-w-[460px]")}>
          Set how many seats you have. Guests reserve one from the link and can see how many are left. Once it’s full, new guests see that it’s full.
        </p>
      </div>
    </section>
  );
}

function Hosts() {
  return (
    <section id="hosts" className={cx(wrap, "scroll-mt-6 pt-28 md:pt-[140px]")}>
      <div className="grid items-center gap-16 rounded-[40px] bg-ink p-[clamp(28px,5vw,72px)] text-paper md:grid-cols-2">
        <div className="flex flex-col gap-[26px]">
          <Eyebrow className="!text-night-text">04 · For hosts</Eyebrow>
          <h2 className={h2}>
            Call numbers
            <br />
            <span className="text-faint">from one screen.</span>
          </h2>
          <p className="max-w-[460px] text-[1.0625rem] leading-relaxed text-[#c9cbc5]">
            Open Host Live on a laptop or projector and tap to call the next number. Guests see it on their phones within seconds.
          </p>
          <Link href="/login" className={cx(buttonClass("primary"), "self-start")}>
            Open Host Live
          </Link>
        </div>
        <DoorScreen />
      </div>
    </section>
  );
}

function Missed() {
  return (
    <section id="missed" className={cx(wrap, "grid scroll-mt-6 items-center gap-12 pt-28 md:grid-cols-2 md:gap-24 md:pt-[140px]")}>
      <div className="flex flex-col gap-[26px]">
        <Eyebrow>05 · Recordings</Eyebrow>
        <h2 className={h2}>
          Couldn’t make it?
          <br />
          <span className="text-faint">Watch it later.</span>
        </h2>
        <p className={cx(lede, "max-w-[460px]")}>
          Upload the recording once, with notes or slides if you have them. Share it for free, for a fee, or with an access code, on the same event
          link.
        </p>
      </div>
      <div className="relative h-[420px] overflow-hidden rounded-[32px] md:h-[520px]">
        <Image src="/brand/portrait.jpg" alt="A smiling woman in a gold head wrap" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover object-[50%_30%]" />
        <RecordingPlayer />
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className={cx(wrap, "grid scroll-mt-6 items-center gap-12 pt-28 md:grid-cols-2 md:gap-24 md:pt-[140px]")}>
      <Receipt />
      <div className="order-1 flex flex-col gap-[26px] md:order-2">
        <Eyebrow>06 · Money</Eyebrow>
        <h2 className={h2}>
          We never hold
          <br />
          <span className="text-faint">your money.</span>
        </h2>
        <p className={cx(lede, "max-w-[460px]")}>
          Guests pay in naira through Paystack, and it settles straight to your bank. Huddle keeps 5%, and Paystack takes its usual processing fee. Free
          events stay free.
        </p>
      </div>
    </section>
  );
}

function MadeFor() {
  const chips: [string, Parameters<typeof Pill>[0]["tone"], number?][] = [
    ["Sunday services", "yellow"],
    ["Conferences", "pink", -4],
    ["Community meetings", "white"],
    ["Classes and workshops", "sky"],
    ["Youth programmes", "lilac", 3],
    ["Weddings", "coral"],
    ["Clinics and queues", "white"],
  ];
  return (
    <section className={cx(wrap, "flex flex-col items-center gap-12 pt-28 text-center md:pt-[140px]")}>
      <Eyebrow>07 · Made for</Eyebrow>
      <h2 className={h2}>Made for churches and communities.</h2>
      <ul className="flex max-w-[980px] flex-wrap justify-center gap-3">
        {chips.map(([label, tone, rot]) => (
          <li key={label}>
            <Pill tone={tone} className="chip-wiggle" style={{ "--r": `${rot ?? 0}deg` } as CSSProperties}>
              {label}
            </Pill>
          </li>
        ))}
      </ul>
    </section>
  );
}

const faqs: [string, string][] = [
  ["Do guests need to download an app?", "No. It’s one link. It opens in WhatsApp’s browser or any phone browser. Guests give a name and email, never a password."],
  [
    "Do you stream the service?",
    "No. Keep using YouTube Live, Zoom, Meet, or just meet in person. Huddle adds the seats, numbers, recordings and payment around it.",
  ],
  ["What if someone loses signal on the day?", "Their number stays on the page once it has loaded, and the host’s screen shows every number as it’s called."],
  ["Can guests stay anonymous?", "If you choose. A Number Picker can ask for names, for email only, or for nothing at all."],
  ["Who can watch the recording?", "Whoever you choose: everyone, the people who paid, or the people with your access code."],
];

function Questions() {
  return (
    <section className={cx(wrap, "grid gap-12 pt-28 md:grid-cols-2 md:gap-24 md:pt-[140px]")}>
      <div className="flex flex-col gap-[26px]">
        <Eyebrow>08 · Questions</Eyebrow>
        <h2 className={h2}>Common questions.</h2>
      </div>
      <Faq items={faqs} />
    </section>
  );
}

function Start() {
  return (
    <section id="start" className={cx(wrap, "pt-28 md:pt-[140px]")}>
      <div className="grid items-center gap-14 rounded-[40px] bg-surface p-[clamp(28px,6vw,96px)] shadow-object md:grid-cols-2">
        <div className="flex flex-col gap-[26px]">
          <h2 className="heading text-[clamp(2.6rem,5vw,4.75rem)] leading-[1.02] tracking-[-0.045em]">
            Ready when you are.
            <br />
            <span className="text-faint">Set up your first event.</span>
          </h2>
          <p className={cx(lede, "max-w-[420px]")}>Sign in with your email, name your organisation, and share your first link. Free to set up.</p>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/login" className={buttonClass("primary", "lg")}>
              Start an event
            </Link>
            <a href="#guests" className={buttonClass("quiet", "lg")}>
              See how it works
            </a>
          </div>
        </div>
        <div className="relative h-[300px] overflow-hidden rounded-[28px] md:h-[380px]">
          <Image src="/brand/canopy.jpg" alt="The peak of a white event tent against a blue sky" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover object-[50%_70%]" />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className={cx(wrap, "flex flex-col gap-10 pb-10 pt-28 md:pt-[140px]")}>
      <div className="flex flex-wrap justify-between gap-6 text-[0.95rem] text-slate">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          <a href="#hosts" className="hover:text-ink">
            For hosts
          </a>
          <a href="#guests" className="hover:text-ink">
            For guests
          </a>
          <a href="#missed" className="hover:text-ink">
            Recordings
          </a>
          <a href="#pricing" className="hover:text-ink">
            Pricing
          </a>
          <Link href="/login" className="hover:text-ink">
            Sign in
          </Link>
        </nav>
        <span>Built by The Watchers Channel &amp; Vivant Enterprises · © 2026</span>
      </div>
      <div className="flex items-center gap-[clamp(12px,2vw,28px)]" aria-label="Huddle" role="img">
        <Mark className="h-auto w-[18%] min-w-16" />
        <span aria-hidden="true" className="text-[clamp(5rem,20vw,18.75rem)] font-medium leading-[0.8] tracking-[-0.06em]">
          huddle
        </span>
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
        <Idea />
        <Guests />
        <Seats />
        <Hosts />
        <Missed />
        <Pricing />
        <MadeFor />
        <Questions />
        <Start />
      </main>
      <Footer />
    </div>
  );
}
