import { Body, Button, Column, Container, Head, Html, Img, Link, Preview, Row, Section, Text } from "@react-email/components";
import type { CSSProperties, ReactNode } from "react";

/*
 * Huddle email system. Table-based (via react-email) so it holds up in Gmail, Outlook and Apple Mail.
 * Warm off-white ground, one light card, ink pill buttons, Newsreader headlines over Geist, a warm red used small.
 * Web fonts load where the client allows it (Apple Mail, iOS); everywhere else falls back to Georgia / Helvetica.
 */

export const colors = {
  ink: "#151413",
  paper: "#F4F1EC",
  surface: "#FBFAF7",
  mist: "#EBE7E0",
  line: "#E0DBD3",
  slate: "#6B6761",
  faint: "#9A958E",
  accent: "#D9472B",
  onInk: "#F3EFE8",
};
export const fonts = {
  sans: "'Geist', 'Helvetica Neue', Helvetica, Arial, sans-serif",
  serif: "'Newsreader', Georgia, 'Times New Roman', serif",
  /** Numbers set in the serif with even-width figures. */
  mono: "'Newsreader', Georgia, 'Times New Roman', serif",
};

const base = () => (process.env.APP_URL ?? "").replace(/\/$/, "");

export const text = {
  eyebrow: { fontFamily: fonts.sans, fontSize: 11, fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: colors.slate, margin: 0 } as CSSProperties,
  heading: { fontFamily: fonts.serif, fontSize: 34, lineHeight: "38px", fontWeight: 400, letterSpacing: "-0.02em", color: colors.ink, margin: "14px 0 0" } as CSSProperties,
  body: { fontFamily: fonts.sans, fontSize: 16, lineHeight: "25px", color: colors.slate, margin: "14px 0 0" } as CSSProperties,
  small: { fontFamily: fonts.sans, fontSize: 13, lineHeight: "20px", color: colors.slate, margin: 0 } as CSSProperties,
};

/** Big eyebrow, headline in ink, optional softened second line. */
export function Headline({ eyebrow, children, soft }: { eyebrow: string; children?: ReactNode; soft?: ReactNode }) {
  return (
    <>
      <Text style={text.eyebrow}>{eyebrow}</Text>
      <Text style={text.heading}>
        {children}
        {soft && (
          <>
            <br />
            <span style={{ color: colors.faint }}>{soft}</span>
          </>
        )}
      </Text>
    </>
  );
}

export function P({ children, style }: { children?: ReactNode; style?: CSSProperties }) {
  return <Text style={{ ...text.body, ...style }}>{children}</Text>;
}

/** Pill button: ink with off-white text. `tone` is kept for older call sites and no longer changes the look. */
export function PillButton({ href, children }: { href: string; children: ReactNode; tone?: "yellow" | "ink" }) {
  return (
    <Button
      href={href}
      style={{
        backgroundColor: colors.ink,
        color: colors.onInk,
        fontFamily: fonts.sans,
        fontSize: 16,
        fontWeight: 500,
        borderRadius: 999,
        padding: "16px 28px",
        textDecoration: "none",
        display: "inline-block",
        marginTop: 28,
      }}
    >
      {children}
    </Button>
  );
}

/** Label/value rows in mono, under a dashed rule, like the receipt on the homepage. */
export function Details({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <Section style={{ marginTop: 28, borderTop: `1px dashed #D9D9D3`, paddingTop: 10 }}>
      {rows.map(([k, v]) => (
        <Row key={k}>
          <Column style={{ fontFamily: fonts.sans, fontSize: 13, color: colors.slate, padding: "8px 0", verticalAlign: "top", width: "38%" }}>{k}</Column>
          <Column style={{ fontFamily: fonts.sans, fontSize: 13, color: colors.ink, padding: "8px 0", textAlign: "right", verticalAlign: "top" }}>{v}</Column>
        </Row>
      ))}
    </Section>
  );
}

export function EmailLayout({
  preview,
  eyebrow,
  reason,
  children,
}: {
  preview: string;
  /** Small mono label at the top right, e.g. "Sign in", "Receipt". */
  eyebrow?: string;
  /** Why this email arrived. Shown in the footer. */
  reason?: string;
  children?: ReactNode;
}) {
  const url = base();
  return (
    <Html lang="en">
      <Head>
        <meta name="color-scheme" content="light" />
        <meta name="supported-color-schemes" content="light" />
        <link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz@6..72&family=Geist:wght@400;500&display=swap" rel="stylesheet" />
      </Head>
      <Preview>{preview}</Preview>
      <Body style={{ backgroundColor: colors.paper, margin: 0, padding: "40px 12px", fontFamily: fonts.sans, color: colors.ink }}>
        <Container style={{ maxWidth: 520, margin: "0 auto" }}>
          <Section style={{ padding: "0 8px 22px" }}>
            <Row>
              <Column style={{ width: 48, verticalAlign: "middle" }}>
                <Link href={url || undefined}>
                  <Img src={`${url}/brand/email/mark-tile.png`} width="40" height="40" alt="Huddle" style={{ display: "block", borderRadius: 999 }} />
                </Link>
              </Column>
              <Column style={{ verticalAlign: "middle" }}>
                <Text style={{ margin: 0, fontFamily: fonts.serif, fontSize: 24, fontWeight: 400, letterSpacing: "-0.02em", color: colors.ink }}>huddle</Text>
              </Column>
              {eyebrow && (
                <Column style={{ verticalAlign: "middle", textAlign: "right" }}>
                  <Text style={{ ...text.eyebrow, display: "inline-block", backgroundColor: colors.surface, border: `1px solid ${colors.line}`, borderRadius: 999, padding: "7px 12px" }}>
                    {eyebrow}
                  </Text>
                </Column>
              )}
            </Row>
          </Section>

          <Section style={{ backgroundColor: colors.surface, borderRadius: 28, padding: "40px 36px", border: `1px solid ${colors.line}` }}>{children}</Section>

          <Section style={{ padding: "26px 8px 0" }}>
            <Text style={{ ...text.small, color: colors.ink, fontWeight: 500 }}>Seats, numbers and recordings on one link.</Text>
            {reason && <Text style={{ ...text.small, marginTop: 6 }}>{reason}</Text>}
            <Text style={{ ...text.small, marginTop: 14, color: colors.faint }}>
              {url ? (
                <Link href={url} style={{ color: colors.faint, textDecoration: "underline" }}>
                  {url.replace(/^https?:\/\//, "")}
                </Link>
              ) : (
                "Huddle"
              )}{" "}
              · Built by The Watchers Channel &amp; Vivant Enterprises
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
