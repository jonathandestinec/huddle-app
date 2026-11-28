---
name: Huddle
description: Seats, numbers and recordings for churches and community events.
version: v4 "playful objects" (Nov 2026)
source: Design canvas "Huddle brand v4" (claude.ai/artifact/8a9rNczdR62RNvYrCNowUp)
colors:
  huddle-yellow: "#FEF16C"
  huddle-yellow-deep: "#F2DB2B"
  huddle-yellow-soft: "#FFF6B0"
  ink: "#141414"
  paper: "#F6F6F3"
  surface: "#FFFFFF"
  mist: "#F1F1EC"
  line: "#E6E6E1"
  slate: "#5F625F"
  faint: "#8A8D8A"
  night: "#1E1F21"
  night-raised: "#2A2B2D"
  night-text: "#A9ABA6"
  danger: "#B4483C"
  huddle-coral: "#FF8A5B"
  huddle-pink: "#F7C6E8"
  huddle-sky: "#B8DDFB"
  huddle-lilac: "#CDBBFA"
typography:
  display:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 5.4vw, 4.875rem)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Host Grotesk"
    fontSize: "clamp(2.35rem, 4.4vw, 4rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Host Grotesk"
    fontSize: "1rem–1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.08em"
    textTransform: uppercase
  numeral:
    fontFamily: "Geist Mono"
    fontWeight: 500
    letterSpacing: "-0.03em"
rounded:
  field: "16px"
  seat: "9–10px"
  object: "28px"
  photo: "32px"
  panel: "40px"
  pill: "9999px"
shadows:
  object: "0 20px 50px rgb(20 20 20 / 0.06)"
  lift: "0 2px 4px rgb(20 20 20 / 0.04), 0 18px 40px -18px rgb(20 20 20 / 0.22)"
---

# Design System: Huddle v4, "playful objects"

The day, as objects you can hold. A warm grey ground, white objects resting on it, one yellow signal, and a handful of pastel pills scattered like things left on a table after a service. The source of truth is the **Huddle brand v4** design canvas; this file is its implementation guide.

## Implementation

- Tokens live in `src/app/globals.css` under `@theme` (Tailwind 4). Use the token classes (`bg-paper`, `text-slate`, `bg-huddle-coral`, `shadow-object`), never raw hexes.
- Fonts load in `src/app/layout.tsx` via `next/font/google`: Host Grotesk (`--font-host-grotesk`, 400/500/600) and Geist Mono (`--font-geist-mono`, 500).
- Utilities: `heading` (Host Grotesk 500, −3.5% tracking), `eyebrow` (mono caps label), `numeral` (mono tabular numbers).
- The mark: `src/components/Mark.tsx` exports `Mark`, `MarkTile` and `Wordmark`. Icons: `src/components/Icons.tsx`.
- Buttons, fields, cards: `src/components/ui.tsx` and `buttonClass()` in `src/components/styles.ts`.
- Photos from the canvas: `public/brand/`. Share card: `src/app/opengraph-image.png` (rendered from the canvas's OG artboard).

## Colour: one signal, five friends

- **Huddle Yellow** means "now" or "yours": the main button, the live dot, a reserved seat, your number, your turn. If two yellow fills compete on one screen, demote one.
- **Ground** (`paper`, #F6F6F3) is every page background. **Surface** (white) is every object on it: cards, fields, the nav pill.
- **Ink** (#141414) for text and dark objects (Host Live, the door screen, the hosts panel). Dark objects use `night`/`night-raised` inside them.
- **Slate** for secondary text. **Faint** only for the softened second line of a large headline (24px+; it fails contrast at body size).
- **Pastels** (coral, pink, sky, lilac) live only on pills and small objects, never behind a headline or as a page background.

## Typography

- **Host Grotesk** for everything you read. Headlines are medium weight with tight tracking (−4%), sentence case, often in two tones: the statement in ink, the aside in faint ("We never hold / your money.").
- **Geist Mono** for seats, numbers, times, prices and pills: caps with +5–8% tracking for labels, tight tracking for big numerals.
- No serif, no italics for emphasis (use the faint second tone), no emoji.

## Shapes and depth

- Pills for buttons, chips and badges. Fields 16px. Objects (cards) 28px. Photos 32px. Big panels 40px.
- Objects rest on the ground with the soft `shadow-object`. Only things that float over the page (sticky save bar, sheets, menus) take `shadow-lift`.
- Scattered pills may rotate ±4–14° on marketing surfaces. App UI stays straight.

## The mark

The canopy: one scallop is one seat. It sits in a round tile: white by default, yellow when it's your turn (success states), ink with a yellow mark for dark moments. The wordmark is lowercase "huddle" in Host Grotesk 500 at −4.5% tracking. The penguin is retired.

## Icons

1.7px line, rounded caps and joins, drawn from everyday objects: canopy (hosts), ticket stub (guests), play (recordings), naira note (pricing), chair (seat), card (number), bell (calling), link.

## Components

- **Buttons:** `primary` yellow (the one thing to do), `dark` ink with yellow text (the strong alternative; hero CTA, success screens), `secondary` white with a hairline, `quiet` mist fill inside white cards, `ghost`, `danger`. All ≥48px tall, medium weight; press scales to 0.97; focus is a soft 4px ring.
- **Fields:** white, 1.5px outline at 20% ink, 16px corners, 48px tall; focus darkens the outline and adds a yellow ring.
- **Objects / cards:** white, 28px, `shadow-object`. Selected: yellow tint with an ink outline.
- **Status pills:** mono caps. Live is ink with a yellow dot; Draft and Ended are mist.
- **Number track:** a dark pill with the called number and your number as yellow and grey discs, joined by a bar.
- **Host Live full screen:** the door screen. Ink background, the called number huge in yellow Geist Mono.

## Writing

Plain and friendly, the way you’d explain it to someone at church. No slang or culture-specific references that only some readers would get, and no forced scene-setting. Never claim what the product doesn't do: seats are capacity-based (no seat map or held rows), the fee is 5%, payments are in naira through Paystack. Example content in visuals ("now calling 41") is illustrative, never presented as a real customer, quote or statistic.
