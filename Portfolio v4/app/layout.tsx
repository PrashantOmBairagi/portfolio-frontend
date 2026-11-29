import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import localFont from "next/font/local";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

// Only the glyphs used in the Sanskrit quote are in this subset, which keeps
// the face to 16 KB while making the line render consistently on every OS.
const devanagari = localFont({
  src: "./fonts/noto-serif-devanagari-subset.woff2",
  variable: "--font-devanagari",
  weight: "400",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#08090B",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://prashantbairagi.tech",
  ),
  title: "Prashant Bairagi — Java Backend Engineer",
  description:
    "Java & Spring Boot developer. I containerize things, put them behind Nginx, and make sure they stay up. Studying at JEC Jabalpur while running production services on AWS.",
  authors: [
    {
      name: "Prashant Bairagi",
      url: "https://github.com/PrashantOmBairagi",
    },
  ],
  creator: "Prashant Bairagi",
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
    "Nginx",
    "MySQL",
    "PostgreSQL",
    "Java Developer",
    "Jabalpur",
  ],
  category: "Portfolio",
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Prashant Bairagi",
    title: "Prashant Bairagi — Java Backend Engineer",
    description:
      "Java & Spring Boot developer building production backends, containerized and deployed on AWS.",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@PrashantOmBairagi",
    title: "Prashant Bairagi — Java Backend Engineer",
    description:
      "Java & Spring Boot developer building production backends, containerized and deployed on AWS.",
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

const PROFILE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Prashant Bairagi",
    url: "https://prashantbairagi.tech/",
    jobTitle: "Java Backend Engineer",
    description:
      "Java & Spring Boot developer building production backends, containerized with Docker, deployed to AWS EC2.",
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
    <html lang="en" className={`${archivo.variable} ${devanagari.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PROFILE_JSON_LD) }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
