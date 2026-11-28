/** Style helpers usable from both server and client components (no "use client"). */

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export type ButtonVariant = "primary" | "secondary" | "quiet" | "ghost" | "dark" | "danger";

/*
 * primary   an inverted pill (ink on light, off-white on dark): the one thing to do on a screen.
 * dark      kept as an alias of primary for older call sites.
 * secondary white object with a hairline.
 * quiet     mist fill, for secondary actions inside white cards.
 */
export const buttonClass = (variant: ButtonVariant = "primary", size: "md" | "lg" = "md") =>
  cx(
    "inline-flex select-none items-center justify-center gap-2 rounded-full font-medium",
    size === "lg" ? "min-h-14 px-7 text-[1.02rem]" : "min-h-12 px-5 text-[0.95rem]",
    "transition-[transform,background-color,box-shadow,opacity] duration-200 ease-[var(--ease-out)] active:scale-[0.97]",
    "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink/15",
    "disabled:pointer-events-none disabled:opacity-45",
    (variant === "primary" || variant === "dark") && "bg-ink text-paper [@media(hover:hover)]:hover:bg-ink/85",
    variant === "secondary" && "bg-surface text-ink ring-1 ring-line [@media(hover:hover)]:hover:ring-ink/30",
    variant === "quiet" && "bg-mist text-ink [@media(hover:hover)]:hover:bg-ink/[0.08]",
    variant === "ghost" && "text-ink [@media(hover:hover)]:hover:bg-mist",
    variant === "danger" && "text-danger [@media(hover:hover)]:hover:bg-danger/[0.06]",
  );
