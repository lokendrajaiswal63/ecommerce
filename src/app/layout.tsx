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
  title: "TrustCart - Secure & Verified Shopping",
  description: "Experience the most trusted way to shop online.",
};

import { Toaster } from "@/components/ui/sonner";
import { Providers } from "./providers";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";
import { TrustBanner } from "@/components/shared/TrustBanner";
import { ChatBot } from "@/components/chat/ChatBot";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Providers>
          <LanguageProvider>
            <Header />
            <TrustBanner />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
            <ChatBot />
            <Toaster />
          </LanguageProvider>
        </Providers>
      </body>
    </html>
  );
}
