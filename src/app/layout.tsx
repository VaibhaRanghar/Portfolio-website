import type React from "react";
import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navigation from "@/components/navigation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vaibhav-ranghar-portfolio.vercel.app"),
  title: "Vaibhav Ranghar — Full-Stack Developer",
  description:
    "Frontend-focused full-stack developer crafting performant, accessible web experiences with React, Next.js, and TypeScript.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Vaibhav Ranghar",
    title: "Vaibhav Ranghar — Full-Stack Developer",
    description:
      "Frontend-focused full-stack developer crafting performant, accessible web experiences with React, Next.js, and TypeScript.",
    images: [
      {
        url: "/explore-case.png",
        width: 1200,
        height: 630,
        alt: "Vaibhav Ranghar — Full-Stack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vaibhav Ranghar — Full-Stack Developer",
    description:
      "Frontend-focused full-stack developer crafting performant, accessible web experiences with React, Next.js, and TypeScript.",
    images: ["/explore-case.png"],
  },
  verification: {
    google: "hj-QFtclia11XATdlK_tILivI4DIGJN8ucY7VPkXOug",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-WT3D3VBQ"
          strategy="beforeInteractive"
        />
        <Script id="google-tag-manager" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
      </head>
      <body className="font-sans antialiased bg-background text-foreground selection:bg-blue-500/30 selection:text-white">
        <Navigation />
        <main className="min-h-screen bg-gradient-to-br pt-24 sm:pt-28 from-blue-500/10 via-transparent to-purple-500/10 text-zinc-100 relative overflow-x-clip">
          {children}
        </main>
      </body>
    </html>
  );
}
