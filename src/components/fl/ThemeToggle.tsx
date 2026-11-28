"use client";
import { useSyncExternalStore } from "react";

/*
 * Light/dark switch. The device decides by default; tapping saves a choice that wins from then on.
 * The choice lives on <html data-theme> (set before paint by the script in the root layout).
 */

const KEY = "huddle:theme";
const listeners = new Set<() => void>();

function effective(): "light" | "dark" {
  const set = document.documentElement.dataset.theme;
  if (set === "light" || set === "dark") return set;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const m = window.matchMedia("(prefers-color-scheme: dark)");
  m.addEventListener("change", cb);
  return () => {
    listeners.delete(cb);
    m.removeEventListener("change", cb);
  };
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, effective, () => null);
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      aria-label={theme ? `Switch to ${next} mode` : "Switch colour mode"}
      onClick={() => {
        document.documentElement.dataset.theme = next;
        try {
          localStorage.setItem(KEY, next);
        } catch {}
        listeners.forEach((l) => l());
      }}
      className={`flex h-9 w-9 items-center justify-center rounded-full text-[var(--fl-muted)] transition-colors hover:text-[var(--fl-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fl-accent)] ${className}`}
    >
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        {theme === "light" ? (
          <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
          </>
        )}
      </svg>
    </button>
  );
}
