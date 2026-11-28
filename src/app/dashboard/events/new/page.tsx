import Link from "next/link";
import { requireCurrentOrg } from "@/lib/orgs/current";
import { EventForm } from "../EventForm";

export default async function NewEventPage() {
  await requireCurrentOrg();
  return (
    <div className="mx-auto max-w-2xl">
      <Link href="/dashboard/events" className="inline-flex min-h-12 items-center font-semibold text-slate">
        ← All events
      </Link>
      <h1 className="mb-8 mt-1 heading text-[2.6rem] leading-none sm:text-5xl">New event</h1>
      <EventForm />
    </div>
  );
}
