import Link from "next/link";
import { requireCurrentOrg } from "@/lib/orgs/current";
import { listBanks } from "@/lib/paystack/client";
import { BankForm } from "./BankForm";

export default async function BankPage() {
  const { org } = await requireCurrentOrg();
  const banks = await listBanks().catch(() => []);
  return (
    <div className="mx-auto max-w-md">
      <h1 className="heading text-4xl leading-tight">Where should money go?</h1>
      <p className="mt-2 text-slate">Step 2 of 2. Guests pay straight into this account.</p>
      {org.paystackSubaccountCode ? (
        <div className="mt-8 rounded-3xl bg-surface shadow-object p-5">
          <p className="font-semibold">You&apos;re all set</p>
          <p className="text-sm text-slate">
            Paying out to {org.bankName} ••••{org.accountLast4}
          </p>
          <Link href="/dashboard/events" className="mt-4 inline-block font-semibold underline">
            Go to your events →
          </Link>
        </div>
      ) : (
        <>
          <BankForm organisationId={org.id} banks={banks} />
          <Link href="/dashboard/events" className="mt-4 block text-center text-sm text-slate underline">
            Skip, I&apos;ll only run free events
          </Link>
        </>
      )}
    </div>
  );
}
