import type { Metadata, Viewport } from "next";
import {
  DM_Sans,
  DM_Serif_Display,
  JetBrains_Mono,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";
import { PORTFOLIO } from "@/data/portfolio";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  variable: "--font-dm-serif",
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PORTFOLIO.profile.name} — ${PORTFOLIO.profile.title}`,
  description: PORTFOLIO.profile.tagline,
  keywords: [
    "Shambhavi Trivedi",
    "Full-Stack Developer",
    "Data Analytics",
    "AI/ML",
    "Java",
    "Spring Boot",
    "Next.js",
    "Power BI",
    "Portfolio",
  ],
  authors: [{ name: PORTFOLIO.profile.name }],
  openGraph: {
    title: `${PORTFOLIO.profile.name} — ${PORTFOLIO.profile.title}`,
    description: PORTFOLIO.profile.tagline,
    type: "website",
    locale: "en_IN",
    siteName: `${PORTFOLIO.profile.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PORTFOLIO.profile.name} — Portfolio`,
    description: PORTFOLIO.profile.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#171522",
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
      data-theme="dark"
      suppressHydrationWarning
      className={`${dmSans.variable} ${playfair.variable} ${dmSerif.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#171522] text-[#E8DCEB] antialiased selection:bg-[#C98BAF]/35 selection:text-white">
        {children}
      </body>
    </html>
  );
}
