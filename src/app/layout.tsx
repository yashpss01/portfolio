import type { Metadata, Viewport } from "next";
import {
  Space_Grotesk,
  Instrument_Serif,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";
import { EditorialMotionProvider } from "@/components/MotionPrimitives";
import { portfolioData } from "@/data/portfolio";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F5F2EB",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: `${portfolioData.person.name} — Software Engineer`,
    template: `%s — ${portfolioData.person.name}`,
  },
  description:
    "Personal engineering portfolio of Yash Pratap Singh Solanki — Software Engineer working across full-stack engineering, enterprise SaaS, and applied AI/ML in Pune, India.",
  keywords: [
    "Yash Pratap Singh Solanki",
    "Software Engineer",
    "Full-Stack Developer",
    "AI ML Engineer",
    "Next.js",
    "TypeScript",
    "Pune",
    "TruDoc",
    "VerifyShield",
    "AltCred",
  ],
  authors: [{ name: portfolioData.person.name }],
  creator: portfolioData.person.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: `${portfolioData.person.name} — Software Engineer`,
    description:
      "Building thoughtful products across full-stack engineering and applied AI. Selected work: TruDoc, VerifyShield, and AltCred.",
    siteName: portfolioData.person.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioData.person.name} — Software Engineer`,
    description:
      "Building thoughtful products across full-stack engineering and applied AI.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.14em] focus:text-paper"
        >
          Skip to main content
        </a>
        <EditorialMotionProvider>{children}</EditorialMotionProvider>
      </body>
    </html>
  );
}
