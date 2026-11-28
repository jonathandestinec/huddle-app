import Link from "next/link";
import { buttonClass } from "@/components/styles";
import { MarkTile } from "@/components/Mark";
import { releaseHoldForReference } from "@/functions/number-picker/release";
import { settlePayment } from "@/lib/payments/settle";

export default async function PaidPage({ params, searchParams }: PageProps<"/[org]/[event]/paid">) {
  const { org, event } = await params;
  const { ref, cancelled } = await searchParams;
  const back = `/${org}/${event}`;
  const result = typeof ref === "string" && ref.startsWith("hud_") ? await settlePayment(ref, "verify").catch(() => "error" as const) : "error";
  const ok = result === "settled" || result === "already_settled";
  // Not paid (cancelled at checkout, or it failed): give back any number they were holding.
  const released =
    !ok && typeof ref === "string" && ref.startsWith("hud_")
      ? await releaseHoldForReference(ref).catch(() => ({ status: "none" as const }))
      : { status: "none" as const };

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 text-center">
      <MarkTile size={88} tone={ok ? "yellow" : "white"} />
      {ok ? (
        <>
          <h1 className="mt-6 heading text-5xl">
            You&apos;re <span className="text-faint">in.</span>
          </h1>
          <p className="mt-2 text-slate">Payment received. We&apos;ve emailed you a receipt.</p>
        </>
      ) : released.status === "released" ? (
        <>
          <h1 className="mt-6 heading text-4xl">Payment cancelled</h1>
          <p className="mt-2 max-w-sm text-slate">
            You weren&apos;t charged, and #{released.number} is free again. Head back to pick a number whenever you&apos;re ready.
          </p>
        </>
      ) : cancelled === "1" && released.status === "none" ? (
        <>
          <h1 className="mt-6 heading text-4xl">Payment cancelled</h1>
          <p className="mt-2 max-w-sm text-slate">You weren&apos;t charged. Head back whenever you&apos;re ready to try again.</p>
        </>
      ) : (
        <>
          <h1 className="mt-6 heading text-4xl">We couldn&apos;t confirm that payment yet</h1>
          <p className="mt-2 max-w-sm text-slate">
            If you were charged, it usually shows up within a minute. Head back to the event and refresh.
          </p>
        </>
      )}
      <Link href={back} className={`${buttonClass(ok ? "dark" : "primary")} mt-8`}>
        Back to the event
      </Link>
    </main>
  );
}
