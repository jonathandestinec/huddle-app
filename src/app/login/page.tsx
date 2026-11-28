import Link from "next/link";
import { Wordmark } from "@/components/Mark";
import { FramedEnter } from "@/components/fl/FramedLink";
import { LoginForm } from "./LoginForm";

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { next } = await searchParams;
  const callbackURL = typeof next === "string" && next.startsWith("/") ? next : "/dashboard";
  return (
    <FramedEnter>
    <main className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-[28px] bg-surface p-6 shadow-object sm:p-9">
        <Link href="/" aria-label="Huddle home" className="mb-8 inline-flex rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink/15">
          <Wordmark size={24} />
        </Link>
        <h1 className="heading text-[2.4rem] leading-[1.04] tracking-[-0.04em]">
          Sign in to <span className="text-faint">Huddle.</span>
        </h1>
        <p className="mt-2 text-slate">New or returning, just use your email.</p>
        <LoginForm callbackURL={callbackURL} />
      </div>
    </main>
    </FramedEnter>
  );
}
