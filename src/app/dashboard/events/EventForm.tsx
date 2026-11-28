"use client";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Button, Card, Field, Input, Textarea } from "@/components/ui";
import { createEventAction, updateEventAction } from "@/lib/events/actions";
import { playSound } from "@/lib/sound";
import { uploadFile } from "@/lib/storage/upload-client";

type Values = {
  title: string;
  description: string;
  startsAtLocal: string;
  endsAtLocal: string;
  venue: string;
  meetingUrl: string;
  coverKey?: string;
};

export function EventForm({ eventId, initial }: { eventId?: string; initial?: Values }) {
  const router = useRouter();
  const [v, setV] = useState<Values>(
    initial ?? { title: "", description: "", startsAtLocal: "", endsAtLocal: "", venue: "", meetingUrl: "" },
  );
  const [cover, setCover] = useState<File | null>(null);
  const [error, setError] = useState<string>();
  const [saved, setSaved] = useState(false);
  const [pending, start] = useTransition();
  const hasMore = !!(initial && (initial.endsAtLocal || initial.description || initial.venue || initial.meetingUrl || initial.coverKey));
  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setSaved(false);
    setV({ ...v, [k]: e.target.value });
  };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(undefined);
    start(async () => {
      try {
        const coverKey = cover ? await uploadFile(cover, "covers") : v.coverKey;
        const input = { ...v, coverKey, endsAtLocal: v.endsAtLocal || undefined };
        if (eventId) {
          const r = await updateEventAction(eventId, input);
          if (!r.ok) return (playSound("bonk"), setError(r.error));
          playSound("pop");
          setSaved(true);
          router.refresh();
        } else {
          const r = await createEventAction(input);
          if (!r.ok) return (playSound("bonk"), setError(r.error));
          router.push(`/dashboard/events/${r.data.id}?step=functions`);
        }
      } catch (err) {
        setError((err as Error).message);
      }
    });
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <Card className="space-y-5">
        <Field label="Event name">
          <Input required value={v.title} onChange={set("title")} placeholder="Sunday Service" />
        </Field>
        <Field label="Starts" hint="Nigeria time">
          <Input type="datetime-local" required value={v.startsAtLocal} onChange={set("startsAtLocal")} />
        </Field>
        <details className="group rounded-2xl bg-mist/60 px-4 py-1" open={hasMore}>
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-medium">
            More details <span className="text-sm font-normal text-slate">optional</span>
          </summary>
          <div className="space-y-5 pb-4 pt-2">
            <Field label="Ends">
              <Input type="datetime-local" value={v.endsAtLocal} onChange={set("endsAtLocal")} />
            </Field>
            <Field label="Description">
              <Textarea rows={3} value={v.description} onChange={set("description")} />
            </Field>
            <Field label="Venue">
              <Input value={v.venue} onChange={set("venue")} placeholder="Main auditorium" />
            </Field>
            <Field label="Online link">
              <Input type="url" inputMode="url" value={v.meetingUrl} onChange={set("meetingUrl")} placeholder="Zoom, YouTube Live…" />
            </Field>
            <Field label="Cover photo">
              <Input type="file" accept="image/png,image/jpeg" className="py-3" onChange={(e) => setCover(e.target.files?.[0] ?? null)} />
            </Field>
          </div>
        </details>
      </Card>

      {error && (
        <p role="alert" className="rounded-2xl bg-danger/[0.08] px-4 py-3 font-medium text-[#8f3328]">
          {error}
        </p>
      )}

      <div className="sticky bottom-3 z-10 flex items-center gap-3 rounded-full bg-surface p-2 shadow-lift sm:static sm:bg-transparent sm:p-0 sm:shadow-none">
        <Button type="submit" size="lg" disabled={pending} className="flex-1 sm:flex-none">
          {pending ? "Saving…" : eventId ? "Save changes" : "Create event"}
        </Button>
        {saved && <span className="pr-2 font-medium text-emerald-800">Saved ✓</span>}
      </div>
    </form>
  );
}
