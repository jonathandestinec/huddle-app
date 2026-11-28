"use client";
import Link from "next/link";
import { animate, motion, useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ComponentProps, type ReactNode } from "react";

/*
 * The framed page transition, after reference 3.
 * Leaving: the whole page shrinks into a rounded frame on a dark surround.
 * Arriving: the next page slides up into the frame, then the frame opens back out to full screen.
 */

const FLAG = "huddle:framed";
const SURROUND = "#050505";

export function FramedLink({ href, children, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const router = useRouter();
  const reduced = useReducedMotion();
  return (
    <Link
      href={href}
      {...rest}
      onClick={async (e) => {
        rest.onClick?.(e);
        if (reduced || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        const page = document.getElementById("fl-root");
        if (!page) return;
        e.preventDefault();
        router.prefetch(href);
        document.documentElement.style.background = SURROUND;
        document.body.style.background = SURROUND;
        page.style.transformOrigin = `50% ${window.scrollY + window.innerHeight / 2}px`;
        page.style.overflow = "hidden";
        // The footer curtain sits fixed behind the page; hide it so only the dark surround shows round the frame.
        document.querySelectorAll<HTMLElement>("footer").forEach((f) => (f.style.visibility = "hidden"));
        await animate(page, { scale: 0.88, borderRadius: "28px" }, { duration: 0.5, ease: [0.76, 0, 0.24, 1] });
        try {
          sessionStorage.setItem(FLAG, "1");
        } catch {}
        router.push(href);
      }}
    >
      {children}
    </Link>
  );
}

/** Wrap the destination page: if we arrived through a FramedLink, slide up into the frame and open out. */
export function FramedEnter({ children }: { children: ReactNode }) {
  const [framed, setFramed] = useState<boolean | null>(null);
  useEffect(() => {
    let f = false;
    try {
      f = sessionStorage.getItem(FLAG) === "1";
      sessionStorage.removeItem(FLAG);
    } catch {}
    document.documentElement.style.background = "";
    document.body.style.background = "";
    const id = requestAnimationFrame(() => setFramed(f));
    return () => cancelAnimationFrame(id);
  }, []);

  if (!framed) return <div className="flex flex-1 flex-col">{children}</div>;
  return (
    <div className="fixed inset-0 z-[80] overflow-y-auto" style={{ background: SURROUND }}>
      <motion.div
        className="flex min-h-full flex-col overflow-hidden bg-paper"
        initial={{ y: "100%", scale: 0.88, borderRadius: 28 }}
        animate={{ y: ["100%", "0%", "0%"], scale: [0.88, 0.88, 1], borderRadius: [28, 28, 0] }}
        transition={{ duration: 1.05, times: [0, 0.55, 1], ease: [0.76, 0, 0.24, 1] }}
        onAnimationComplete={() => setFramed(false)}
      >
        {children}
      </motion.div>
    </div>
  );
}
