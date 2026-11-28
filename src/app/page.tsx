import { FlNav } from "@/components/fl/FlNav";
import { HeroIntro } from "@/components/fl/HeroIntro";
import { FooterCurtain, HowItWorks, Pricing, Statement } from "@/components/fl/Sections";

/*
 * Landing page: dark-first editorial with a light twin.
 * Hero with the photo intro → how it works (pinned title, live demos) → full-bleed photo → pricing → footer curtain.
 * The page content is a card on top of the fixed footer; scrolling to the end lifts it away to reveal the footer.
 */
export default function Home() {
  return (
    <div className="fl overflow-x-clip">
      <FlNav />
      <div
        id="fl-root"
        className="relative z-10 mb-[min(620px,88svh)] rounded-b-[28px] bg-[var(--fl-bg)] pb-32 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)] sm:pb-40"
      >
        <main>
          <HeroIntro />
          <HowItWorks />
          <Statement />
          <Pricing />
        </main>
      </div>
      <FooterCurtain />
    </div>
  );
}
