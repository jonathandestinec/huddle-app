import { Link, Section, Text } from "@react-email/components";
import { EmailLayout, Headline, P, PillButton, colors, fonts, text } from "./Layout";

export function MagicLinkEmail({ url }: { url: string }) {
  return (
    <EmailLayout
      preview="Tap to sign in to Huddle. No password needed."
      eyebrow="Sign in"
      reason="You asked to sign in with this email address. If that wasn’t you, ignore this email and nothing changes."
    >
      <Headline eyebrow="Your link" soft="No password needed.">
        Here’s your way in.
      </Headline>
      <P>Tap the button and you’ll land straight in Huddle, signed in on this device.</P>
      <PillButton href={url}>Sign in to Huddle</PillButton>
      <Section style={{ marginTop: 28, backgroundColor: colors.mist, borderRadius: 16, padding: "14px 16px" }}>
        <Text style={{ ...text.small, color: colors.ink }}>This link works once and expires in 5 minutes.</Text>
        <Text style={{ ...text.small, marginTop: 6 }}>
          Button not working? Paste this into your browser:{" "}
          <Link href={url} style={{ color: colors.ink, fontFamily: fonts.mono, fontSize: 12, wordBreak: "break-all" }}>
            {url}
          </Link>
        </Text>
      </Section>
    </EmailLayout>
  );
}
