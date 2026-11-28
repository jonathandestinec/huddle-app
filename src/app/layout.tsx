import type { Metadata, Viewport } from "next";
import { Geist_Mono, Host_Grotesk } from "next/font/google";
import "./globals.css";

const hostGrotesk = Host_Grotesk({
  variable: "--font-host-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["500"],
});

const description =
  "Seats, numbers and recordings for churches, owambes and community days. One link on the family WhatsApp. No app, no password.";

export const metadata: Metadata = {
  title: { default: "Huddle: pick a seat, take a number, enjoy the day", template: "%s · Huddle" },
  description,
  openGraph: { title: "Huddle", description, siteName: "Huddle", type: "website" },
  twitter: { card: "summary_large_image", title: "Huddle", description },
};

export const viewport: Viewport = { themeColor: "#f6f6f3" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${hostGrotesk.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink">{children}</body>
    </html>
  );
}
