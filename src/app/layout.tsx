import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/navigation";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vaibhav Ranghar - Full-Stack Developer",
  description:
    "Frontend-focused developer with exceptional debugging skills and a passion for crafting performant user experiences.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <Navigation />
        <main className="min-h-screen bg-gradient-to-br pt-24 sm:pt-28 from-blue-500/10 via-transparent to-purple-500/10 text-white relative overflow-hidden">
          {children}
        </main>
      </body>
    </html>
  );
}
