import type { Metadata, Viewport } from "next";
import {
  Archivo,
  IBM_Plex_Mono,
  Space_Grotesk,
  Noto_Serif_Devanagari,
} from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import {
  SITE_DESCRIPTION,
  SITE_LAST_MODIFIED,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const notoSerifDevanagari = Noto_Serif_Devanagari({
  variable: "--font-noto-serif-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "600"],
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: "Prashant Bairagi", url: "https://github.com/PrashantOmBairagi" }],
  creator: "Prashant Bairagi",
  publisher: "Prashant Bairagi",
  keywords: [
    "Prashant Bairagi",
    "Java Backend Engineer",
    "Spring Boot Developer",
    "Backend Developer India",
    "REST API",
    "Spring Security",
    "JWT Authentication",
    "Docker",
    "AWS EC2",
    "Nginx Reverse Proxy",
    "MySQL",
    "PostgreSQL",
    "Java Developer",
    "Jabalpur",
  ],
  category: "Portfolio",
  icons: {
    icon: "/assets/favicon.svg",
    shortcut: "/favicon.ico",
  },
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  appleWebApp: {
    capable: true,
    title: "Prashant Bairagi",
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: "Prashant Bairagi",
    title: "Prashant Bairagi — Java Backend Engineer",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    creator: "@PrashantOmBairagi",
    title: "Prashant Bairagi — Java Backend Engineer",
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/#profile`,
  url: `${SITE_URL}/`,
  dateModified: SITE_LAST_MODIFIED.toISOString(),
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/assets/prashant-cutout.webp`,
    jobTitle: "Java Backend Engineer",
    description:
      "Java & Spring Boot backend engineer building stateless JWT-secured REST APIs, containerized with Docker, deployed to AWS EC2.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jabalpur",
      addressRegion: "Madhya Pradesh",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Jabalpur Engineering College",
    },
    knowsAbout: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "REST API",
      "Docker",
      "AWS EC2",
      "Nginx",
      "MySQL",
      "PostgreSQL",
      "JWT Authentication",
    ],
    sameAs: [
      "https://github.com/PrashantOmBairagi",
      "https://www.linkedin.com/in/prashant-bairagi-kmlpr/",
      "https://leetcode.com/u/prashantbairagi2018/",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${spaceGrotesk.variable} ${plexMono.variable} ${notoSerifDevanagari.variable}`}
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
