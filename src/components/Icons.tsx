import type { ReactNode } from "react";

/* Huddle v4 icons: 1.7px line, rounded ends, drawn from things in the room. Colour follows currentColor. */

function Icon({ size = 16, children, label }: { size?: number; children: ReactNode; label?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      {children}
    </svg>
  );
}

type P = { size?: number; label?: string };

/** Hosts: a canopy. */
export const CanopyIcon = (p: P) => (
  <Icon {...p}>
    <path d="M3 12 Q9 10 12 4 Q15 10 21 12" />
    <path d="M5 12v7M19 12v7M3 20h18" />
  </Icon>
);

/** Guests: a ticket stub. */
export const StubIcon = (p: P) => (
  <Icon {...p}>
    <path d="M4 8h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z" />
    <path d="M14 8v10" strokeDasharray="2 2" />
  </Icon>
);

/** Missed it: play. */
export const PlayIcon = (p: P) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M10 8.5l5 3.5-5 3.5z" />
  </Icon>
);

/** Pricing: a naira note. */
export const NoteIcon = (p: P) => (
  <Icon {...p}>
    <path d="M3 7h18v10H3z" />
    <circle cx="12" cy="12" r="2.4" />
    <path d="M6.5 10v4M17.5 10v4" />
  </Icon>
);

/** Seat: a chair. */
export const ChairIcon = (p: P) => (
  <Icon {...p}>
    <path d="M6 20v-6h12v6" />
    <path d="M7 14V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v7" />
  </Icon>
);

/** Number: a card. */
export const CardIcon = (p: P) => (
  <Icon {...p}>
    <rect x="4" y="4" width="16" height="16" rx="3" />
    <path d="M9 9h6M9 12h6M9 15h3" />
  </Icon>
);

/** Calling: a bell. */
export const BellIcon = (p: P) => (
  <Icon {...p}>
    <path d="M7 11a5 5 0 0 1 10 0v2H7z" />
    <path d="M12 6V4M5 17h14" />
  </Icon>
);

/** One link. */
export const LinkIcon = (p: P) => (
  <Icon {...p}>
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
    <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  </Icon>
);
