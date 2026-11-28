"use client";
import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { Button, cx } from "@/components/ui";
import type { HostState } from "@/functions/number-picker/host";
import { callNextNumberAction, callNumberAction, uncallNumberAction } from "@/functions/number-picker/host-actions";
import { useLive } from "@/lib/realtime";
import { playSound } from "@/lib/sound";

type Serialised = Omit<HostState, "claims"> & { claims: (Omit<HostState["claims"][number], "calledAt"> & { calledAt: string | Date | null })[] };

export function HostLive({ functionId, eventId, title, initial }: { functionId: string; eventId: string; title: string; initial: Serialised }) {
  const { data, refresh } = useLive<Serialised>(`/api/functions/${functionId}/host-state`, 2000, initial);
  const state = data ?? initial;
  const [present, setPresent] = useState(false);
  const [error, setError] = useState<string>();
  const [info, setInfo] = useState<string>();
  const [pending, start] = useTransition();
  const byNumber = useMemo(() => new Map(state.claims.map((c) => [c.number, c])), [state.claims]);
  const picked = state.claims.filter((c) => c.status === "confirmed");
  const waiting = picked.filter((c) => !c.calledAt).length;
  const calledEntry = state.called != null ? byNumber.get(state.called) : undefined;

  const run = (fn: () => Promise<{ ok: true; data: unknown } | { ok: false; error: string }>, onData?: (d: unknown) => void) =>
    start(async () => {
      setError(undefined);
      setInfo(undefined);
      const r = await fn();
      if (!r.ok) {
        playSound("bonk");
        setError(r.error);
      } else onData?.(r.data);
      refresh();
    });

  const callNext = () => {
    playSound("tap");
    run(() => callNextNumberAction(functionId), (n) => n == null && setInfo("Everyone who picked a number has been called."));
  };

  const banner = (big: boolean) => (
    <div className={cx("rounded-[28px] text-center", big ? "bg-night p-10 text-on-night" : "bg-surface p-8 text-ink shadow-object")} aria-live="polite">
      <p className={cx("eyebrow", big ? "text-night-text" : "text-slate")}>Now calling</p>
      <p
        key={state.called ?? "none"}
        className={cx("numeral animate-[sheet-in_300ms_var(--ease-drawer)] leading-none tracking-[-0.04em]", big ? "text-[clamp(6rem,24vw,18rem)] text-on-night" : "text-[clamp(5rem,18vw,14rem)]")}
      >
        {state.called ?? <span className={cx("block py-[0.35em] font-sans text-[clamp(1.4rem,3vw,2rem)] font-medium tracking-[-0.02em]", big ? "text-night-text" : "text-slate")}>No number called yet</span>}
      </p>
      {calledEntry?.name && !big && <p className="mt-2 text-lg text-ink/70">{calledEntry.name}</p>}
    </div>
  );

  if (present) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-night p-8 text-on-night">
        <p className="flex items-center gap-3 text-xl text-night-text">
          <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          {title} · Live
        </p>
        <div className="w-full max-w-4xl">{banner(true)}</div>
        <div className="flex gap-3">
          <Button size="lg" className="!bg-on-night !text-night" onClick={callNext} disabled={pending || waiting === 0}>
            Call next number
          </Button>
          <Button variant="secondary" size="lg" className="!bg-night-raised !text-on-night !ring-0" onClick={() => setPresent(false)}>
            Exit full screen
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Link href={`/dashboard/events/${eventId}?step=share`} className="inline-flex min-h-12 items-center font-semibold text-slate">
          ← Back to event
        </Link>
        <h1 className="heading text-[2.4rem] leading-none sm:text-5xl">{title}</h1>
        <p className="mt-2 text-slate">
          {picked.length} {picked.length === 1 ? "person has" : "people have"} picked a number
          {state.anonymous ? " (anonymous)" : state.hideIdentity ? " (names hidden)" : ""} · {waiting} still waiting
        </p>
      </div>

      {banner(false)}

      <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <Button size="lg" onClick={callNext} disabled={pending || waiting === 0}>
          {waiting === 0 ? "No one waiting" : "Call next number"}
        </Button>
        {state.called != null && (
          <Button variant="secondary" size="lg" disabled={pending} onClick={() => run(() => uncallNumberAction(functionId, state.called!))}>
            Undo last call
          </Button>
        )}
        <Button variant="secondary" size="lg" onClick={() => setPresent(true)}>
          Show full screen
        </Button>
      </div>

      {error && <p role="alert" className="rounded-2xl bg-danger/[0.08] px-4 py-3 font-medium text-danger">{error}</p>}
      {info && <p className="rounded-2xl bg-mist px-4 py-3 font-medium text-ink">{info}</p>}

      <section>
        <h2 className="mb-3 text-[0.95rem] font-medium text-slate">Or tap a number</h2>
        <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
          {Array.from({ length: state.max - state.min + 1 }, (_, i) => state.min + i).map((n) => {
            const c = byNumber.get(n);
            const isCalled = state.called === n;
            return (
              <button
                key={n}
                type="button"
                disabled={!c || c.status !== "confirmed" || pending}
                onClick={() => {
                  playSound("tap");
                  run(() => callNumberAction(functionId, n));
                }}
                title={c?.name ? `${c.name}${c.email ? ` · ${c.email}` : ""}` : undefined}
                aria-label={`Number ${n}${c ? (c.name ? `, ${c.name}` : ", picked") : ", free"}`}
                className={cx(
                  "numeral flex min-h-14 flex-col items-center justify-center rounded-xl p-1 !tracking-normal transition-transform duration-150 active:scale-95",
                  !c && "bg-mist/70 text-ink/45",
                  c?.status === "held" && "bg-mist text-ink/40",
                  c?.status === "confirmed" && !isCalled && (c.calledAt ? "bg-huddle-yellow/45" : "bg-huddle-yellow"),
                  isCalled && "bg-ink text-paper",
                )}
              >
                {n}
                {c?.status === "confirmed" && c.name && <span className="w-full truncate text-[11px] font-normal">{c.name.split(" ")[0]}</span>}
              </button>
            );
          })}
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate" aria-label="Key">
          <li className="flex items-center gap-2"><span className="h-3 w-3 rounded-[4px] bg-huddle-yellow" />Waiting</li>
          <li className="flex items-center gap-2"><span className="h-3 w-3 rounded-[4px] bg-huddle-yellow/45" />Called</li>
          <li className="flex items-center gap-2"><span className="h-3 w-3 rounded-[4px] bg-mist" />Free</li>
        </ul>
      </section>
    </div>
  );
}
