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

/** Recordings: play. */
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

export const CalendarIcon = (p: P) => (
  <Icon {...p}>
    <rect x="4" y="5" width="16" height="15" rx="3" />
    <path d="M8 3v4M16 3v4M4 10h16" />
  </Icon>
);

export const PinIcon = (p: P) => (
  <Icon {...p}>
    <path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z" />
    <circle cx="12" cy="10" r="2.2" />
  </Icon>
);

export const LockIcon = (p: P) => (
  <Icon {...p}>
    <rect x="5" y="11" width="14" height="9" rx="2.5" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </Icon>
);

export const HeadphonesIcon = (p: P) => (
  <Icon {...p}>
    <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
    <rect x="3.5" y="14" width="4" height="6" rx="1.5" />
    <rect x="16.5" y="14" width="4" height="6" rx="1.5" />
  </Icon>
);

export const FileIcon = (p: P) => (
  <Icon {...p}>
    <path d="M7 3h7l4 4v14H7z" />
    <path d="M14 3v4h4M10 12h5M10 15h5" />
  </Icon>
);

export const ImageIcon = (p: P) => (
  <Icon {...p}>
    <rect x="4" y="5" width="16" height="14" rx="3" />
    <circle cx="9" cy="10" r="1.6" />
    <path d="M5 17l4.5-4 3.5 3 2.5-2 3.5 3" />
  </Icon>
);

export const VideoIcon = (p: P) => (
  <Icon {...p}>
    <rect x="3" y="6" width="13" height="12" rx="3" />
    <path d="M16 10.5l5-3v9l-5-3z" />
  </Icon>
);

export const PollIcon = (p: P) => (
  <Icon {...p}>
    <path d="M5 20V12M10 20V6M15 20v-9M20 20v-5" />
  </Icon>
);

export const QuestionIcon = (p: P) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.4V14M12 17h.01" />
  </Icon>
);

export const MegaphoneIcon = (p: P) => (
  <Icon {...p}>
    <path d="M4 10v4h3l8 4V6l-8 4z" />
    <path d="M18 9.5a3.5 3.5 0 0 1 0 5M8 14l1 5" />
  </Icon>
);

export const ChatIcon = (p: P) => (
  <Icon {...p}>
    <path d="M5 5h14v10H10l-4 4v-4H5z" />
  </Icon>
);

export const CertificateIcon = (p: P) => (
  <Icon {...p}>
    <rect x="4" y="4" width="16" height="12" rx="2" />
    <circle cx="12" cy="15" r="3" />
    <path d="M10.5 17.5 10 21l2-1 2 1-.5-3.5M8 8h8" />
  </Icon>
);

const byName = {
  canopy: CanopyIcon,
  stub: StubIcon,
  play: PlayIcon,
  note: NoteIcon,
  chair: ChairIcon,
  card: CardIcon,
  bell: BellIcon,
  link: LinkIcon,
  calendar: CalendarIcon,
  pin: PinIcon,
  lock: LockIcon,
  headphones: HeadphonesIcon,
  file: FileIcon,
  image: ImageIcon,
  video: VideoIcon,
  poll: PollIcon,
  question: QuestionIcon,
  megaphone: MegaphoneIcon,
  chat: ChatIcon,
  certificate: CertificateIcon,
} as const;

export type IconName = keyof typeof byName;

/** Look an icon up by name (for data like the Function registry). */
export function NamedIcon({ name, ...p }: P & { name: IconName }) {
  const C = byName[name];
  return <C {...p} />;
}
