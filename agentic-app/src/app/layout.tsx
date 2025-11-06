import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "National NCD Portal | Ministry of Health & Family Welfare",
  description:
    "Unified platform for surveillance, programme management, and digital innovations supporting Non-Communicable Disease control across India.",
  metadataBase: new URL("https://agentic-064a7c00.vercel.app"),
  openGraph: {
    title: "National NCD Portal",
    description:
      "Data-driven insights, programme playbooks, and support for accelerating NCD prevention and control.",
    url: "https://agentic-064a7c00.vercel.app",
    siteName: "NCD India Portal",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "National NCD Portal",
    description:
      "Digital public infrastructure for prevention and control of Non-Communicable Diseases",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
