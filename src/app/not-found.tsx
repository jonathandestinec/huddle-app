import Link from "next/link";
import { buttonClass } from "@/components/styles";
import { MarkTile } from "@/components/Mark";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 text-center">
      <MarkTile size={88} />
      <h1 className="mt-6 heading text-4xl">
        This huddle has <span className="text-faint">wandered off.</span>
      </h1>
      <p className="mt-2 text-slate">The link might be wrong, or the event isn&apos;t public yet.</p>
      <Link href="/" className={`${buttonClass("primary")} mt-6`}>
        Back to Huddle
      </Link>
    </main>
  );
}
