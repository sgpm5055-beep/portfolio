import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CommandPalette } from "@/components/CommandPalette";
import { CustomCursor } from "@/components/CustomCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shekhar Gupta — Senior Product Leader",
  description:
    "Senior Product Leader building AI-native systems. Voice agents, CRMs, intelligence engines. Strategic bets, shipped weekly.",
  metadataBase: new URL("https://shekhar-portfolio.vercel.app"),
  openGraph: {
    title: "Shekhar Gupta — Senior Product Leader",
    description:
      "Senior Product Leader building AI-native systems. Strategic bets, shipped weekly.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shekhar Gupta — Senior Product Leader",
    description: "Senior Product Leader building AI-native systems.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full grain selection:bg-accent selection:text-background">
        <SmoothScroll />
        <CustomCursor />
        <CommandPalette />
        {children}
      </body>
    </html>
  );
}
