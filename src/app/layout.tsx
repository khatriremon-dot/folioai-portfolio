import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Analytics } from '@vercel/analytics/next';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FolioAI - Create Your Portfolio in Minutes",
  description:
    "Build a stunning portfolio website without signing up. Try for free, pay only when you're ready to publish.",
  keywords: [
    "FolioAI",
    "portfolio",
    "portfolio builder",
    "website builder",
    "developer portfolio",
    "designer portfolio",
    "resume",
    "personal website",
  ],
  authors: [{ name: "FolioAI Team" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "FolioAI - Create Your Portfolio in Minutes",
    description:
      "Build a stunning portfolio website without signing up. Try for free, pay only when you're ready to publish.",
    siteName: "FolioAI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FolioAI - Create Your Portfolio in Minutes",
    description:
      "Build a stunning portfolio website without signing up. Try for free, pay only when you're ready to publish.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
