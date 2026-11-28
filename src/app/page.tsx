import { FlNav } from "@/components/fl/FlNav";
import { HeroIntro } from "@/components/fl/HeroIntro";

/*
 * Framer-style landing page (test branch). Checkpoint 4: the hero, built first for review.
 * The remaining sections (seats, numbers, Host Live, recordings, pricing, footer curtain) come after sign-off.
 */
export default function Home() {
  return (
    <div className="fl min-h-screen overflow-x-clip">
      <FlNav />
      <main>
        <HeroIntro />
        <section id="how" className="flex min-h-[80vh] items-center justify-center px-4 text-center">
          <p className="max-w-[40ch] text-[0.95rem] text-[var(--fl-muted)]">
            Hero preview. Scroll up and down to see the nav gather into a pill. The rest of the page (seats, numbers, Host Live, recordings, pricing and
            the footer curtain) comes next.
          </p>
        </section>
      </main>
    </div>
  );
}
