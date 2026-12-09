import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import {
  Atkinson_Hyperlegible,
  Fraunces,
  Space_Mono,
} from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { AppProviders } from "./providers";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-atkinson",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

/* Caveat is self-hosted: the next/font/google loader for it failed the
   production build. One variable woff2 covers weights 500 and 700. */
const caveat = localFont({
  src: "./fonts/Caveat-latin.woff2",
  weight: "400 700",
  variable: "--font-caveat",
  display: "swap",
});

/* Indic scripts (Devanagari, Telugu, Tamil, Kannada, Malayalam, Bengali,
   Gujarati) fall back to the OS's installed Noto/system fonts via the
   font stacks in globals.css. next/font Noto loaders broke the build. */

const SITE_URL = "https://bytelearn17.vercel.app";
const SITE_TITLE = "ByteLearn — Ask it. Learn it.";
const SITE_DESCRIPTION =
  "Turn any question into a chalkboard-style animated lesson, narrated in English, Hindi, Telugu, Tamil, Kannada, Malayalam, Bengali, Marathi or Gujarati.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "ByteLearn",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVariables = [
    fraunces.variable,
    atkinson.variable,
    spaceMono.variable,
    caveat.variable,
  ].join(" ");

  return (
    <ClerkProvider>
      <html lang="en" className={fontVariables}>
        <head>
          {/* Indic script fallbacks; unicode-range means each file only downloads when that script is shown. */}
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
          {/* eslint-disable-next-line @next/next/no-page-custom-font -- root app layout, applies to every page */}
          <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;500&family=Noto+Sans+Devanagari:wght@400;500&family=Noto+Sans+Gujarati:wght@400;500&family=Noto+Sans+Kannada:wght@400;500&family=Noto+Sans+Malayalam:wght@400;500&family=Noto+Sans+Tamil:wght@400;500&family=Noto+Sans+Telugu:wght@400;500&display=swap" />
        </head>
        <body
          className={`font-sans antialiased overflow-x-hidden min-h-screen`}
        >
          {/* Providers ensure TanStack Query and theming are available across the app */}
          <AppProviders>{children}</AppProviders>
        </body>
      </html>
    </ClerkProvider>
  );
}
