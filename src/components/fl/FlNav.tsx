"use client";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Mark } from "../Mark";
import { FramedLink } from "./FramedLink";
import { ThemeToggle } from "./ThemeToggle";

/*
 * Navigation, after references 4 and 5:
 * - at the top it's a quiet full-width bar;
 * - once you scroll it gathers into a small frosted pill in the centre (a layout morph, not a swap);
 * - "Menu" opens a panel that slides in from the right while the page dims behind it.
 */

const spring = { type: "spring", stiffness: 420, damping: 38, mass: 0.9 } as const;
const links = [
  { href: "#how", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "/login", label: "Sign in" },
];

export function FlNav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 80));
  const compact = scrolled;

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center">
        <motion.nav
          layout
          transition={spring}
          aria-label="Main"
          className={
            compact
              ? "pointer-events-auto mt-3 flex items-center gap-1 rounded-full border border-[var(--fl-line)] bg-[var(--fl-glass)] p-1.5 pl-3.5 shadow-[0_10px_40px_-12px_rgb(0_0_0/0.35)] backdrop-blur-xl"
              : "pointer-events-auto flex w-full max-w-[1440px] items-center justify-between px-4 py-4 sm:px-8 sm:py-6"
          }
        >
          <motion.span layout="position" transition={spring}>
            <Link href="/" aria-label="Huddle home" className="flex items-center gap-2 rounded-full text-[var(--fl-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fl-accent)]">
              <Mark size={26} />
              <span className="fl-serif text-[1.15rem] leading-none">huddle</span>
            </Link>
          </motion.span>

          <motion.div layout="position" transition={spring} className="flex items-center gap-1 sm:gap-2">
            {!compact && (
              <div className="hidden items-center gap-7 pr-4 text-[0.82rem] text-[var(--fl-muted)] md:flex">
                {links.map((l) =>
                  l.href === "/login" ? (
                    <FramedLink key={l.label} href={l.href} className="transition-colors hover:text-[var(--fl-fg)]">
                      {l.label}
                    </FramedLink>
                  ) : (
                    <Link key={l.label} href={l.href} className="transition-colors hover:text-[var(--fl-fg)]">
                      {l.label}
                    </Link>
                  ),
                )}
              </div>
            )}
            {!compact && <ThemeToggle className="hidden md:flex" />}
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="fl-menu"
              className={`${compact ? "flex" : "flex md:hidden"} h-9 items-center gap-2 rounded-full px-3.5 text-[0.82rem] text-[var(--fl-fg)] transition-colors hover:bg-[var(--fl-line)]`}
            >
              Menu
              <span aria-hidden="true" className="flex flex-col gap-[3px]">
                <span className="block h-px w-3.5 bg-current" />
                <span className="block h-px w-3.5 bg-current" />
              </span>
            </button>
            <FramedLink
              href="/login"
              className="flex h-9 items-center rounded-full bg-[var(--fl-pill-bg)] px-4 text-[0.82rem] font-medium text-[var(--fl-pill-fg)] transition-transform active:scale-[0.97]"
            >
              Start an event
            </FramedLink>
          </motion.div>
        </motion.nav>
      </header>
      <Menu open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const first = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    setTimeout(() => first.current?.focus(), 120);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const items = [
    { href: "#how", label: "How it works" },
    { href: "#pricing", label: "Pricing" },
    { href: "/login", label: "Sign in" },
    { href: "/login", label: "Start an event" },
  ];

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="scrim"
            className="fixed inset-0 z-[60] bg-[var(--fl-scrim)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
          />
          <motion.aside
            key="panel"
            id="fl-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-y-0 right-0 z-[61] flex w-[min(420px,100vw)] flex-col bg-[var(--fl-pill-bg)] p-6 text-[var(--fl-pill-fg)] sm:p-9"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[0.75rem] uppercase tracking-[0.14em] opacity-50">Menu</span>
              <button type="button" onClick={onClose} aria-label="Close menu" className="flex h-9 w-9 items-center justify-center rounded-full border border-current/20 transition-opacity hover:opacity-70">
                <svg width="12" height="12" viewBox="0 0 12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                  <path d="M1 1l10 10M11 1 1 11" />
                </svg>
              </button>
            </div>
            <nav className="mt-16 flex flex-col gap-1" aria-label="Menu links">
              {items.map((it, i) => (
                <motion.span
                  key={it.label}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.18 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    ref={i === 0 ? first : undefined}
                    href={it.href}
                    onClick={onClose}
                    className="group flex items-center gap-3 py-1.5 text-[2.6rem] leading-[1.1] focus-visible:outline-none"
                  >
                    <span className="fl-serif transition-colors duration-300 group-hover:text-[var(--fl-accent)] group-focus-visible:text-[var(--fl-accent)]">
                      <span className="inline-block w-0 overflow-hidden align-middle transition-[width] duration-300 group-hover:w-6 group-focus-visible:w-6">–</span>
                      {it.label}
                    </span>
                  </Link>
                </motion.span>
              ))}
            </nav>
            <div className="mt-auto flex items-center justify-between text-[0.82rem] opacity-60">
              <span>Seats, numbers and recordings on one link.</span>
              <ThemeToggle className="!text-current" />
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
