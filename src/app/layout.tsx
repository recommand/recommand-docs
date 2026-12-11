import { RootProvider } from "fumadocs-ui/provider/next";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { Providers } from "@/components/providers";
import { searchOptions } from "@/lib/layout.shared";
import "./globals.css";
import "./api-reference.css";
import "./styles/guides.css";
import "./styles/home.css";
import "./styles/country-guides.css";
import "./styles/changelog-faq.css";
import { defaultOpenGraph, defaultTwitter, titleTemplate } from "@/lib/seo";

// The brand fonts ship in @recommand/brand. Loading them through next/font
// preloads them and exposes the variables globals.css reads.
const schibsted = localFont({
  src: "../../node_modules/@recommand/brand/fonts/schibsted-grotesk.woff2",
  variable: "--font-schibsted",
  weight: "400 700",
  display: "swap",
});

const geistMono = localFont({
  src: "../../node_modules/@recommand/brand/fonts/geist-mono.woff2",
  variable: "--font-geist-mono",
  weight: "400 600",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Recommand Docs",
    template: titleTemplate,
  },
  description: "Documentation for the Recommand Peppol API",
  metadataBase: new URL("https://docs.recommand.eu"),
  openGraph: defaultOpenGraph,
  twitter: defaultTwitter,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${schibsted.variable} ${geistMono.variable} flex min-h-dvh flex-col`}
      >
        <Providers>
          <RootProvider search={searchOptions} theme={{ enabled: true }}>
            {children}
          </RootProvider>
        </Providers>
      </body>
    </html>
  );
}
