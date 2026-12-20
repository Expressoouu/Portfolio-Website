import type { Metadata } from "next";
import { DM_Serif_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SiteNav from "./components/site/SiteNav";
import SiteFooter from "./components/site/SiteFooter";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const displaySerif = DM_Serif_Display({
  variable: "--font-display-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Sonny Sarkar — Quant Dev · Guitar",
  description:
    "Sonny Sarkar: quant developer and M.Sc. Data Science student in Hamburg. Low-latency C++, matching engines, Monte Carlo pricing and risk, and jazz guitar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jetbrainsMono.variable} ${displaySerif.variable} antialiased bg-jazz-bg text-jazz-fg font-sans`}
      >
        <div className="relative z-10 flex flex-col min-h-screen">
          <SiteNav />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
