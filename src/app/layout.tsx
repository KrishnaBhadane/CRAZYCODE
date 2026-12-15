import type { Viewport } from "next";
import { display, sans } from "@/lib/fonts";
import { siteMetadata } from "@/lib/seo";
import "./globals.css";

export const metadata = siteMetadata;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="bg-white text-[#333333] antialiased">{children}</body>
    </html>
  );
}
