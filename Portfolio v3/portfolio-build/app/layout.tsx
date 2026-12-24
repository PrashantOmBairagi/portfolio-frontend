import type { Metadata, Viewport } from "next";
import {
  Archivo,
  Hanken_Grotesk,
  IBM_Plex_Mono,
  Noto_Serif_Devanagari,
} from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${hankenGrotesk.variable} ${plexMono.variable} ${notoSerifDevanagari.variable}`}
    >
      <body className="antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
