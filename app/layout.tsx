import type { Metadata } from "next";
import { MouseField } from "./components/MouseField";
import "./globals.css";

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
      <body>
        <MouseField />
        {children}
      </body>
    </html>
  );
}
