import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sohan Basa - Portfolio",
  description: "AI ML Engineer | Data Scientist | Software Developer",
  keywords: ["AI", "Machine Learning", "Data Science", "Software Development", "Python", "Java", "Spring Boot"],
  openGraph: {
    title: "Sohan Basa - Portfolio",
    description: "AI ML Engineer | Data Scientist | Software Developer",
    url: "https://sohanbasa.github.io",
    siteName: "Sohan Basa Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#080B14",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className={`${inter.variable} font-body text-text bg-background antialiased`}>
        {children}
      </body>
    </html>
  );
}