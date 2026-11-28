import { Section, Text } from "@react-email/components";
import { Details, EmailLayout, Headline, P, PillButton, colors, fonts, text } from "./Layout";

export function AccessEmail({
  kind,
  name,
  eventTitle,
  orgName,
  when,
  functionLabel,
  number,
  amount,
  url,
}: {
  kind: "receipt" | "registered";
  name: string;
  eventTitle: string;
  orgName: string;
  when: string;
  functionLabel: string;
  number?: number | null;
  amount?: string | null;
  url: string;
}) {
  const first = name.split(" ")[0];
  const hasNumber = number != null;
  const preview = hasNumber ? `Your number is ${number} for ${eventTitle}.` : kind === "receipt" ? `Paid. You’re in for ${eventTitle}.` : `You’re in for ${eventTitle}.`;

  return (
    <EmailLayout preview={preview} eyebrow={kind === "receipt" ? "Receipt" : "You’re in"} reason={`You’re getting this because you joined ${eventTitle} with ${orgName} on Huddle.`}>
      {hasNumber ? (
        <Headline eyebrow={orgName} soft="Keep this handy.">
          Your number is {number}, {first}.
        </Headline>
      ) : (
        <Headline eyebrow={orgName} soft={kind === "receipt" ? "Payment received." : "See you there."}>
          You’re in, {first}.
        </Headline>
      )}
      <P>
        <strong style={{ color: colors.ink, fontWeight: 500 }}>{eventTitle}</strong> · {when}
      </P>

      {hasNumber && (
        <Section style={{ marginTop: 26, backgroundColor: colors.yellow, borderRadius: 24, padding: "24px 26px" }}>
          <Text style={{ ...text.eyebrow, color: colors.ink }}>Your number · {functionLabel}</Text>
          <Text style={{ margin: "6px 0 0", fontFamily: fonts.mono, fontSize: 96, lineHeight: "92px", fontWeight: 500, letterSpacing: "-0.04em", color: colors.ink }}>
            {number}
          </Text>
          <Text style={{ ...text.small, color: colors.ink, marginTop: 12 }}>Open the event page on the day. It lights up the moment your number is called.</Text>
        </Section>
      )}

      <Details
        rows={[
          ["Event", eventTitle],
          ["When", when],
          ["Host", orgName],
          [hasNumber ? "Function" : "You have", functionLabel],
          ...(kind === "receipt" && amount ? ([["Paid", amount]] as [string, string][]) : []),
        ]}
      />
      {kind === "receipt" && amount && <Text style={{ ...text.small, marginTop: 8 }}>Paid through Paystack, straight to {orgName}.</Text>}

      <PillButton href={url} tone={hasNumber ? "ink" : "yellow"}>
        Open the event
      </PillButton>
    </EmailLayout>
  );
}
