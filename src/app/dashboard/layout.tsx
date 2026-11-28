import Link from "next/link";
import { MarkTile } from "@/components/Mark";
import { SoundToggle } from "@/components/SoundToggle";
import { ThemeToggle } from "@/components/fl/ThemeToggle";
import { requireUser } from "@/lib/auth/session";
import { getMyOrganisations } from "@/lib/orgs/service";
import { SignOutButton } from "./SignOutButton";

export default async function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  const user = await requireUser();
  const [org] = await getMyOrganisations(user.id);
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="sticky top-0 z-30 border-b border-line bg-paper/95">
        <div className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-3">
          <Link href="/dashboard" className="flex min-h-12 items-center gap-2 font-semibold">
            <MarkTile size={36} />
            <span className="truncate">{org?.name ?? "Huddle"}</span>
          </Link>
          <nav className="ml-auto flex items-center gap-1 text-[0.95rem]">
            {org && (
              <>
                <Link href="/dashboard/events" className="hidden min-h-12 items-center rounded-full px-4 font-medium text-ink transition-colors sm:flex [@media(hover:hover)]:hover:bg-mist [@media(hover:hover)]:hover:text-ink">
                  Events
                </Link>
                <Link
                  href="/dashboard/onboarding/bank"
                  className="hidden min-h-12 items-center rounded-full px-4 font-medium text-ink transition-colors sm:flex [@media(hover:hover)]:hover:bg-mist [@media(hover:hover)]:hover:text-ink"
                >
                  Payouts
                </Link>
              </>
            )}
            <ThemeToggle />
            <SoundToggle />
            <SignOutButton email={user.email} />
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-28 pt-8 sm:pb-16">{children}</main>
    </div>
  );
}
