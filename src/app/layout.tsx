import type { Metadata, Viewport } from "next";
import {
  Barlow_Condensed,
  IBM_Plex_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-krishna-brown.vercel.app"),
  title: {
    default: `${PORTFOLIO_PROFILE.fullName} — Portfolio Archive`,
    template: `%s · ${PORTFOLIO_PROFILE.fullName}`,
  },
  description: PORTFOLIO_PROFILE.heroSummary,
  keywords: [
    "Anak Agung Gede Bagus Krishna Maha Putra",
    "Krishna Maha Putra",
    "Data Analyst",
    "Data Science",
    "Data Engineer",
    "AI Automation",
    "Workflow Automation",
    "Credit Risk Analytics",
    "n8n",
    "SQL",
    "Python",
    "Tableau",
    "Power BI",
    "Next.js",
  ],
  authors: [{ name: PORTFOLIO_PROFILE.fullName }],
  creator: PORTFOLIO_PROFILE.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: `${PORTFOLIO_PROFILE.fullName} — Data Analytics & Workflow Automation`,
    description: PORTFOLIO_PROFILE.heroSummary,
    siteName: PORTFOLIO_PROFILE.fullName,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PORTFOLIO_PROFILE.fullName} — Data Analytics & Workflow Automation`,
    description: PORTFOLIO_PROFILE.heroSummary,
  },
};

export const viewport: Viewport = {
  themeColor: "#faf8f5",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PORTFOLIO_PROFILE.fullName,
  alternateName: "Krishna Maha Putra",
  jobTitle: "Credit Risk Analytics & Workflow Automation",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: PORTFOLIO_PROFILE.education.institution,
  },
  email: `mailto:${PORTFOLIO_PROFILE.links.email}`,
  telephone: "+6281547478010",
  sameAs: [
    PORTFOLIO_PROFILE.links.linkedinUrl,
    PORTFOLIO_PROFILE.links.githubUrl,
  ],
  knowsAbout: [
    "Data Analytics",
    "Credit Risk Analytics",
    "Workflow Automation",
    "SQL",
    "Python",
    "n8n",
    "JavaScript",
    "Tableau",
    "Power BI",
    "Looker Studio",
    "Next.js",
    "PostgreSQL",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen drafting-grid text-obsidian antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-crimson focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-sheet"
        >
          Skip to portfolio content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
