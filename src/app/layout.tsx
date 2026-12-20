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

const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: `${PORTFOLIO.profile.name} — ${PORTFOLIO.profile.title}`,
  description: PORTFOLIO.profile.tagline,
  alternates: {
    canonical: "/",
  },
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
    url: "/",
    type: "website",
    locale: "en_IN",
    siteName: `${PORTFOLIO.profile.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PORTFOLIO.profile.name} — Portfolio`,
    description: PORTFOLIO.profile.tagline,
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#171522" },
    { media: "(prefers-color-scheme: light)", color: "#fff8fa" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Pre-hydration script to apply saved theme immediately with zero FOUC
const themeInitScript = `
(function(){
  try {
    var t = localStorage.getItem('portfolio-theme');
    if (t === 'light' || t === 'dark') {
      document.documentElement.setAttribute('data-theme', t);
      document.documentElement.classList.toggle('dark', t === 'dark');
      document.documentElement.style.colorScheme = t;
    }
  } catch(e) {}
})();
`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PORTFOLIO.profile.name,
  jobTitle: PORTFOLIO.profile.title,
  description: PORTFOLIO.profile.tagline,
  email: `mailto:${PORTFOLIO.profile.email}`,
  url: siteOrigin,
  sameAs: [PORTFOLIO.profile.github, PORTFOLIO.profile.linkedin].filter(Boolean),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lucknow",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "SRM Institute of Science and Technology, Ghaziabad",
  },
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
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#171522] text-[#E8DCEB] antialiased selection:bg-[#C98BAF]/35 selection:text-white">
        {children}
      </body>
    </html>
  );
}
