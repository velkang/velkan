import type { Metadata } from "next";
import { Protest_Strike, Syne } from "next/font/google";
import "./globals.css";

const protestStrike = Protest_Strike({
  variable: "--font-protest-strike",
  subsets: ["latin"],
  weight: "400",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://velkan.xyz"),
  title: "Oluwadamilare Osinaya | Full-Stack Software Engineer",
  description: "Full-stack software engineer building web applications, backend services, and payment-integrated products. Explore professional experience and independent projects.",
  alternates: { canonical: "/" },
};

import { Navbar } from "@/components";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${protestStrike.variable} ${syne.variable} antialiased`}
      >
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
