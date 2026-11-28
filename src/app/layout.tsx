import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Host_Grotesk, Newsreader } from "next/font/google";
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

/* Framer-landing test: editorial serif + small sans. */
const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"], axes: ["opsz"], style: ["normal", "italic"] });
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

/** Sets the theme before first paint so there's no flash: a saved choice wins, otherwise the device decides. */
const themeScript = `try{var t=localStorage.getItem("huddle:theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

const description =
  "Seats, numbers and recordings for churches and community events. Share one link. No app to download, no password to remember.";

export const metadata: Metadata = {
  title: { default: "Huddle: seats, numbers and recordings for your events", template: "%s · Huddle" },
  description,
  openGraph: { title: "Huddle", description, siteName: "Huddle", type: "website" },
  twitter: { card: "summary_large_image", title: "Huddle", description },
};

export const viewport: Viewport = { themeColor: "#f6f6f3" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${hostGrotesk.variable} ${geistMono.variable} ${newsreader.variable} ${geist.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink">{children}</body>
    </html>
  );
}
