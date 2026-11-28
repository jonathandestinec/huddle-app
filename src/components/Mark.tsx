import { cx } from "./styles";

/** The canopy path. One scallop is one seat. */
export const CANOPY_PATH =
  "M10 58 Q48 50 60 8 Q72 50 110 58 L110 62 A16.667 16.667 0 0 1 76.667 62 A16.667 16.667 0 0 1 43.333 62 A16.667 16.667 0 0 1 10 62 Z";

/** The Huddle canopy mark on its own. Colour follows `currentColor`. */
export function Mark({ size = 26, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={Math.round((size * 74) / 104)} viewBox="8 6 104 74" aria-hidden="true" className={className}>
      <path fill="currentColor" d={CANOPY_PATH} />
    </svg>
  );
}

/**
 * The mark in its round tile. White by default; yellow when it's your turn; ink (with a yellow mark) for dark moments.
 */
export function MarkTile({
  size = 44,
  tone = "white",
  className,
}: {
  size?: number;
  tone?: "white" | "yellow" | "ink";
  className?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex shrink-0 items-center justify-center rounded-full",
        tone === "white" && "bg-surface text-ink ring-1 ring-line",
        tone === "yellow" && "bg-huddle-yellow text-ink",
        tone === "ink" && "bg-ink text-paper",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <Mark size={Math.round(size * 0.58)} />
    </span>
  );
}

/** Mark plus the lowercase wordmark. */
export function Wordmark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-[0.4em] font-serif font-normal tracking-[-0.02em]", className)} style={{ fontSize: size }}>
      <Mark size={Math.round(size * 1.4)} />
      huddle
    </span>
  );
}
