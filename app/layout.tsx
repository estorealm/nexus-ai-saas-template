import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Nexus AI — Automate Everything. Scale Infinitely.",
    template: "%s | Nexus AI",
  },
  description:
    "The AI-powered workflow automation platform for modern teams. Connect your tools, automate your workflows, and scale your business without writing a single line of code.",
  keywords: [
    "workflow automation",
    "AI automation",
    "no-code automation",
    "zapier alternative",
    "business automation",
    "integration platform",
    "SaaS automation",
  ],
  authors: [{ name: "Nexus AI", url: "https://nexus-ai.com" }],
  creator: "Nexus AI",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nexus-ai.com",
    siteName: "Nexus AI",
    title: "Nexus AI — Automate Everything. Scale Infinitely.",
    description:
      "The AI-powered workflow automation platform for modern teams. Connect your tools, automate your workflows, and scale your business without writing a single line of code.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexus AI — Automate Everything. Scale Infinitely.",
    description:
      "The AI-powered workflow automation platform for modern teams.",
    creator: "@nexusai",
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
    <html lang="en" className={`${inter.variable} dark`}>
      <body className="bg-[#0A0A0F] text-[#F8F8FF] antialiased overflow-x-hidden min-h-screen font-sans flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
