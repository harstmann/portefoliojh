import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jocelyn Hermann | Développeur Full Stack",
  description:
    "Portfolio de Jocelyn Hermann — Développeur Full Stack passionné basé à Madagascar. Spécialisé en React, Next.js, Node.js, Django et plus. Plus de 20 projets réalisés.",
  keywords: [
    "Jocelyn Hermann",
    "Développeur Full Stack",
    "Madagascar",
    "React",
    "Next.js",
    "Node.js",
    "Django",
    "Vue.js",
    "Développeur Web",
    "Fianarantsoa",
    "Portfolio",
  ],
  authors: [{ name: "Jocelyn Hermann" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Jocelyn Hermann | Développeur Full Stack",
    description:
      "Développeur Full Stack passionné avec une solide formation en informatique et une expertise dans le développement moderne des technologies frontend et backend.",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jocelyn Hermann | Développeur Full Stack",
    description:
      "Développeur Full Stack passionné — React, Next.js, Node.js, Django",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
