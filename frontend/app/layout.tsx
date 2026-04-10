import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { LegalChatbot } from "@/components/chatbot/LegalChatbot";
import { Providers } from "@/app/providers";
import "@/app/globals.css";

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body"
});

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display"
});

export const metadata: Metadata = {
  title: "CounselFlow",
  description: "Professional legal lead management platform for advocate firms"
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${bodyFont.variable} ${displayFont.variable} bg-black text-white [font-family:var(--font-body)]`}
      >
        <Providers>
          {children}
          <LegalChatbot />
        </Providers>
      </body>
    </html>
  );
}
