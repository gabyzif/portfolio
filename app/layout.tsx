import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MouseField } from "./components/MouseField";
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
  title: "Gaby Zifferman — Frontend Developer & Multimedia Designer",
  description:
    "Portfolio of Gaby Zifferman, a Barcelona-based frontend developer and multimedia designer working across editorial interfaces, interaction systems, and AI education.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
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
        <MouseField />
        {children}
      </body>
    </html>
  );
}
