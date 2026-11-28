import { Body, Container, Head, Html, Preview, Section, Text } from "@react-email/components";
import type { ReactNode } from "react";

export const colors = { yellow: "#FEF16C", ink: "#141414", paper: "#F6F6F3", slate: "#5F625F" };
export const fonts = { sans: "'Host Grotesk', Helvetica, Arial, sans-serif", mono: "'Geist Mono', ui-monospace, Menlo, Consolas, monospace" };

export function EmailLayout({ preview, children }: { preview: string; children: ReactNode }) {
  return (
    <Html>
      <Head />
      <Preview>{preview}</Preview>
      <Body style={{ backgroundColor: colors.paper, fontFamily: fonts.sans, color: colors.ink }}>
        <Container style={{ maxWidth: 480, margin: "0 auto", padding: "32px 20px" }}>
          <Text style={{ fontSize: 26, fontWeight: 500, letterSpacing: "-0.04em", margin: "0 0 24px" }}>huddle</Text>
          <Section style={{ backgroundColor: "#FFFFFF", borderRadius: 24, padding: 28 }}>{children}</Section>
          <Text style={{ color: colors.slate, fontSize: 12, marginTop: 24 }}>
            Where organisations bring their people together.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

export const buttonStyle = {
  backgroundColor: colors.yellow,
  color: colors.ink,
  borderRadius: 999,
  padding: "12px 22px",
  fontWeight: 500,
  textDecoration: "none",
  display: "inline-block",
};
